using Darsikhoon.Application.Abstractions;
using Darsikhoon.Application.Auth;
using Darsikhoon.Domain;
using Darsikhoon.Infrastructure.Email;
using Darsikhoon.Persistence.Identity;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Options;

namespace Darsikhoon.Infrastructure.Auth;

public sealed class IdentityAuthService(
    UserManager<ApplicationUser> userManager,
    SignInManager<ApplicationUser> signInManager,
    IEmailSender emailSender,
    ILocationService locationService,
    CurrentUserAccessor currentUser,
    IOptions<WebOptions> webOptions) : IAuthService
{
    public async Task<AuthResult> RegisterAsync(RegisterRequest request, CancellationToken cancellationToken)
    {
        var existing = await userManager.FindByEmailAsync(request.Email);
        if (existing is not null)
        {
            return AuthResult.Fail("An account with this email already exists.");
        }

        if (!await locationService.ExistsAsync(
                request.CountryCode,
                request.ProvinceCode,
                request.CityCode,
                cancellationToken))
        {
            return AuthResult.Fail("Choose a country, province, and city from the lists.");
        }

        var firstName = request.FirstName.Trim();
        var lastName = request.LastName.Trim();
        var user = new ApplicationUser
        {
            Id = Guid.NewGuid(),
            UserName = request.Email,
            Email = request.Email,
            FirstName = firstName,
            LastName = lastName,
            DisplayName = $"{firstName} {lastName}".Trim(),
            Phone = request.Phone.Trim(),
            PhoneNumber = request.Phone.Trim(),
            BirthDate = request.BirthDate,
            CountryCode = request.CountryCode.Trim().ToUpperInvariant(),
            ProvinceCode = request.ProvinceCode.Trim(),
            CityCode = request.CityCode.Trim(),
            AddressLine = request.AddressLine.Trim(),
            HowHeard = request.HowHeard,
            ReferralCode = string.IsNullOrWhiteSpace(request.ReferralCode) ? null : request.ReferralCode.Trim(),
            CreatedAt = DateTimeOffset.UtcNow,
            EmailConfirmed = false
        };

        var created = await userManager.CreateAsync(user, request.Password);
        if (!created.Succeeded)
        {
            return AuthResult.Fail(string.Join(" ", created.Errors.Select(e => e.Description)));
        }

        await userManager.AddToRoleAsync(user, AppRoles.Payer);
        await signInManager.SignInAsync(user, isPersistent: true);
        await SendConfirmationAsync(user, cancellationToken);

        return AuthResult.Ok(await ToDtoAsync(user));
    }

    public async Task<AuthResult> LoginAsync(LoginRequest request, CancellationToken cancellationToken)
    {
        var user = await userManager.FindByEmailAsync(request.Email);
        if (user is null)
        {
            return AuthResult.Fail("Invalid email or password.");
        }

        var result = await signInManager.PasswordSignInAsync(user, request.Password, isPersistent: true, lockoutOnFailure: false);
        if (!result.Succeeded)
        {
            return AuthResult.Fail("Invalid email or password.");
        }

        return AuthResult.Ok(await ToDtoAsync(user));
    }

    public Task LogoutAsync(CancellationToken cancellationToken) => signInManager.SignOutAsync();

    public async Task<CurrentUserDto?> GetCurrentUserAsync(CancellationToken cancellationToken)
    {
        var user = await currentUser.GetAsync();
        return user is null ? null : await ToDtoAsync(user);
    }

    public async Task<OperationResult> ConfirmEmailAsync(Guid userId, string token, CancellationToken cancellationToken)
    {
        var user = await userManager.FindByIdAsync(userId.ToString());
        if (user is null)
        {
            return OperationResult.Fail("Confirmation link is invalid.");
        }

        if (user.EmailConfirmed)
        {
            return OperationResult.Ok();
        }

        var result = await userManager.ConfirmEmailAsync(user, token);
        return result.Succeeded
            ? OperationResult.Ok()
            : OperationResult.Fail("Confirmation link is invalid or expired.");
    }

    public async Task<OperationResult> ResendConfirmationAsync(CancellationToken cancellationToken)
    {
        var user = await currentUser.GetAsync();
        if (user is null)
        {
            return OperationResult.Fail("Sign in to resend the confirmation email.");
        }

        if (user.EmailConfirmed)
        {
            return OperationResult.Ok();
        }

        await SendConfirmationAsync(user, cancellationToken);
        return OperationResult.Ok();
    }

    public async Task RequestPasswordResetAsync(string email, CancellationToken cancellationToken)
    {
        var user = await userManager.FindByEmailAsync(email);
        if (user is null)
        {
            return;
        }

        var token = await userManager.GeneratePasswordResetTokenAsync(user);
        var link =
            $"{webOptions.Value.PublicBaseUrl.TrimEnd('/')}/set-new-password?email={Uri.EscapeDataString(user.Email ?? email)}&token={Uri.EscapeDataString(token)}";
        await emailSender.SendAsync(
            user.Email!,
            "Reset your Darsikhoon password",
            $"Open this link to set a new password: {link}",
            cancellationToken);
    }

    public async Task<OperationResult> ResetPasswordAsync(
        string email,
        string token,
        string newPassword,
        CancellationToken cancellationToken)
    {
        var user = await userManager.FindByEmailAsync(email);
        if (user is null)
        {
            return OperationResult.Fail("Reset link is invalid or expired.");
        }

        var result = await userManager.ResetPasswordAsync(user, token, newPassword);
        return result.Succeeded
            ? OperationResult.Ok()
            : OperationResult.Fail("Reset link is invalid or expired.");
    }

    public async Task<OperationResult> ChangePasswordAsync(
        string currentPassword,
        string newPassword,
        CancellationToken cancellationToken)
    {
        var user = await currentUser.GetAsync();
        if (user is null)
        {
            return OperationResult.Fail("Sign in to change the password.");
        }

        var result = await userManager.ChangePasswordAsync(user, currentPassword, newPassword);
        if (!result.Succeeded)
        {
            return OperationResult.Fail(string.Join(" ", result.Errors.Select(e => e.Description)));
        }

        await signInManager.RefreshSignInAsync(user);
        return OperationResult.Ok();
    }

    private async Task SendConfirmationAsync(ApplicationUser user, CancellationToken cancellationToken)
    {
        var token = await userManager.GenerateEmailConfirmationTokenAsync(user);
        var link =
            $"{webOptions.Value.PublicBaseUrl.TrimEnd('/')}/confirm-email?userId={user.Id}&token={Uri.EscapeDataString(token)}";
        await emailSender.SendAsync(
            user.Email!,
            "Confirm your Darsikhoon email",
            $"Hello {user.DisplayName}, confirm your email with this link: {link}",
            cancellationToken);
    }

    private async Task<CurrentUserDto> ToDtoAsync(ApplicationUser user)
    {
        var roles = await userManager.GetRolesAsync(user);
        return new CurrentUserDto(
            user.Id,
            user.Email ?? string.Empty,
            user.DisplayName,
            user.FirstName,
            user.LastName,
            user.EmailConfirmed,
            roles.ToArray());
    }
}
