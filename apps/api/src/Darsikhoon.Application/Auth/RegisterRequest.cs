namespace Darsikhoon.Application.Auth;

public sealed record RegisterRequest(
    string Email,
    string Password,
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
