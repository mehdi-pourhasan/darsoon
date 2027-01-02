using Darsikhoon.Application.Auth;
using MediatR;

namespace Darsikhoon.Application.Auth.Register;

public sealed record RegisterCommand(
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
    string ReferralCode) : IRequest<AuthResult>;
