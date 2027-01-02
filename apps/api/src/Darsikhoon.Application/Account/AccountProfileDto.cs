namespace Darsikhoon.Application.Account;

public sealed record AccountProfileDto(
    Guid Id,
    string Email,
    string FirstName,
    string LastName,
    string DisplayName,
    string Phone,
    DateOnly? BirthDate,
    string CountryCode,
    string ProvinceCode,
    string CityCode,
    string AddressLine,
    string HowHeard,
    string ReferralCode,
    DateTimeOffset MembershipDate,
    bool HasPhoto,
    bool EmailConfirmed);
