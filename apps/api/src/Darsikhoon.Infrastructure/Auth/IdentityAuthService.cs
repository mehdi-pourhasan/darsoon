using Darsikhoon.Application.Abstractions;
using Darsikhoon.Application.Auth;
using Darsikhoon.Domain;
using Darsikhoon.Persistence.Identity;
using Microsoft.AspNetCore.Identity;

namespace Darsikhoon.Infrastructure.Auth;

public sealed class IdentityAuthService(
    UserManager<ApplicationUser> userManager,
    SignInManager<ApplicationUser> signInManager,
    IEmailSender emailSender) : IAuthService
{
    public async Task<AuthResult> RegisterAsync(RegisterRequest request, CancellationToken cancellationToken)
    {
        var existing = await userManager.FindByEmailAsync(request.Email);
        if (existing is not null)
        {
            return AuthResult.Fail("An account with this email already exists.");
        }

        var user = new ApplicationUser
        {
            Id = Guid.NewGuid(),
            UserName = request.Email,
            Email = request.Email,
            DisplayName = request.DisplayName.Trim(),
            CreatedAt = DateTimeOffset.UtcNow,
            EmailConfirmed = true
        };

        var created = await userManager.CreateAsync(user, request.Password);
        if (!created.Succeeded)
        {
            return AuthResult.Fail(string.Join(" ", created.Errors.Select(e => e.Description)));
        }

        var role = request.Role == AppRoles.Tutor ? AppRoles.Tutor : AppRoles.Payer;
        await userManager.AddToRoleAsync(user, role);
        await signInManager.SignInAsync(user, isPersistent: true);
        await emailSender.SendAsync(
            user.Email!,
            "Darsikhoon account created",
            $"Hello {user.DisplayName}, your Darsikhoon account is ready.",
            cancellationToken);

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
        var user = await userManager.GetUserAsync(signInManager.Context.User);
        return user is null ? null : await ToDtoAsync(user);
    }

    private async Task<CurrentUserDto> ToDtoAsync(ApplicationUser user)
    {
        var roles = await userManager.GetRolesAsync(user);
        return new CurrentUserDto(user.Id, user.Email ?? string.Empty, user.DisplayName, roles.ToArray());
    }
}
