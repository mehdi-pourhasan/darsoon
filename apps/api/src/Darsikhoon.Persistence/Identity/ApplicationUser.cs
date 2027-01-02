using Microsoft.AspNetCore.Identity;

namespace Darsikhoon.Persistence.Identity;

public sealed class ApplicationUser : IdentityUser<Guid>
{
    public string DisplayName { get; set; } = string.Empty;

    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;

    public string Phone { get; set; } = string.Empty;

    public DateOnly? BirthDate { get; set; }

    public string CountryCode { get; set; } = string.Empty;

    public string ProvinceCode { get; set; } = string.Empty;

    public string CityCode { get; set; } = string.Empty;

    public string AddressLine { get; set; } = string.Empty;

    public string HowHeard { get; set; } = string.Empty;

    public string? ReferralCode { get; set; }

    public string? ProfilePhotoStoredName { get; set; }

    public string? ProfilePhotoContentType { get; set; }

    public DateTimeOffset CreatedAt { get; set; }
}
