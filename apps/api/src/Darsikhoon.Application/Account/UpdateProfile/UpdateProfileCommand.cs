using Darsikhoon.Application.Auth;
using MediatR;

namespace Darsikhoon.Application.Account.UpdateProfile;

public sealed record UpdateProfileCommand(
    string FirstName,
    string LastName,
    string Phone,
    DateOnly BirthDate,
    string CountryCode,
    string ProvinceCode,
    string CityCode,
    string AddressLine,
    string HowHeard,
    string ReferralCode) : IRequest<OperationResult>;
