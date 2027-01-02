namespace Darsikhoon.Api.Contracts;

public sealed record UpdateProfileHttpRequest(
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
