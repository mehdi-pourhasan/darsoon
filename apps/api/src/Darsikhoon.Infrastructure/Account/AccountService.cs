using Darsikhoon.Application.Abstractions;
using Darsikhoon.Application.Account;
using Darsikhoon.Application.Auth;
using Darsikhoon.Infrastructure.Auth;
using Darsikhoon.Persistence.Identity;
using Microsoft.AspNetCore.Identity;

namespace Darsikhoon.Infrastructure.Account;

public sealed class AccountService(
    UserManager<ApplicationUser> userManager,
    CurrentUserAccessor currentUser,
    ILocationService locationService,
    IFileStorage fileStorage) : IAccountService
{
    private static readonly HashSet<string> AllowedPhotoTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        "image/jpeg",
        "image/png",
        "image/webp"
    };

    public async Task<AccountProfileDto?> GetProfileAsync(CancellationToken cancellationToken)
    {
        var user = await currentUser.GetAsync();
        return user is null ? null : ToDto(user);
    }

    public async Task<OperationResult> UpdateProfileAsync(UpdateProfileRequest request, CancellationToken cancellationToken)
    {
        var user = await currentUser.GetAsync();
        if (user is null)
        {
            return OperationResult.Fail("Sign in to edit the profile.");
        }

        if (!await locationService.ExistsAsync(
                request.CountryCode,
                request.ProvinceCode,
                request.CityCode,
                cancellationToken))
        {
            return OperationResult.Fail("Choose a country, province, and city from the lists.");
        }

        user.FirstName = request.FirstName.Trim();
        user.LastName = request.LastName.Trim();
        user.DisplayName = $"{user.FirstName} {user.LastName}".Trim();
        user.Phone = request.Phone.Trim();
        user.PhoneNumber = user.Phone;
        user.BirthDate = request.BirthDate;
        user.CountryCode = request.CountryCode.Trim().ToUpperInvariant();
        user.ProvinceCode = request.ProvinceCode.Trim();
        user.CityCode = request.CityCode.Trim();
        user.AddressLine = request.AddressLine.Trim();
        user.HowHeard = request.HowHeard;
        user.ReferralCode = string.IsNullOrWhiteSpace(request.ReferralCode) ? null : request.ReferralCode.Trim();

        var updated = await userManager.UpdateAsync(user);
        return updated.Succeeded
            ? OperationResult.Ok()
            : OperationResult.Fail(string.Join(" ", updated.Errors.Select(e => e.Description)));
    }

    public async Task<OperationResult> SavePhotoAsync(
        Stream content,
        string fileName,
        string contentType,
        long size,
        CancellationToken cancellationToken)
    {
        var user = await currentUser.GetAsync();
        if (user is null)
        {
            return OperationResult.Fail("Sign in to upload a photo.");
        }

        if (size <= 0)
        {
            return OperationResult.Fail("Photo is empty.");
        }

        if (size > 2_000_000)
        {
            return OperationResult.Fail("Photo must be 2 MB or smaller.");
        }

        if (!AllowedPhotoTypes.Contains(contentType))
        {
            return OperationResult.Fail("Photo must be a JPEG, PNG, or WebP image.");
        }

        var stored = await fileStorage.SaveAsync(content, fileName, contentType, cancellationToken);
        user.ProfilePhotoStoredName = stored.StoredName;
        user.ProfilePhotoContentType = stored.ContentType;
        var updated = await userManager.UpdateAsync(user);
        return updated.Succeeded
            ? OperationResult.Ok()
            : OperationResult.Fail(string.Join(" ", updated.Errors.Select(e => e.Description)));
    }

    public async Task<ProfilePhotoDto?> OpenPhotoAsync(CancellationToken cancellationToken)
    {
        var user = await currentUser.GetAsync();
        if (user?.ProfilePhotoStoredName is null || user.ProfilePhotoContentType is null)
        {
            return null;
        }

        var stream = await fileStorage.OpenReadAsync(user.ProfilePhotoStoredName, cancellationToken);
        return stream is null ? null : new ProfilePhotoDto(stream, user.ProfilePhotoContentType);
    }

    private static AccountProfileDto ToDto(ApplicationUser user) =>
        new(
            user.Id,
            user.Email ?? string.Empty,
            user.FirstName,
            user.LastName,
            user.DisplayName,
            user.Phone,
            user.BirthDate,
            user.CountryCode,
            user.ProvinceCode,
            user.CityCode,
            user.AddressLine,
            user.HowHeard,
            user.ReferralCode ?? string.Empty,
            user.CreatedAt,
            user.ProfilePhotoStoredName is not null,
            user.EmailConfirmed);
}
