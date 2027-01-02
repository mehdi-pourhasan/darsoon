namespace Darsikhoon.Application.Account;

public sealed record UpdateProfileRequest(
    string FirstName,
    string LastName,
    string Phone,
    DateOnly BirthDate,
    string CountryCode,
    string ProvinceCode,
    string CityCode,
    string AddressLine,
    string HowHeard,
    string ReferralCode);
