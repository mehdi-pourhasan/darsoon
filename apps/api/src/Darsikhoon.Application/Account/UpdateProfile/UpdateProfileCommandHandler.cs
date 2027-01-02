using Darsikhoon.Application.Abstractions;
using Darsikhoon.Application.Auth;
using MediatR;

namespace Darsikhoon.Application.Account.UpdateProfile;

public sealed class UpdateProfileCommandHandler(IAccountService accountService)
    : IRequestHandler<UpdateProfileCommand, OperationResult>
{
    public Task<OperationResult> Handle(UpdateProfileCommand request, CancellationToken cancellationToken)
    {
        return accountService.UpdateProfileAsync(
            new UpdateProfileRequest(
                request.FirstName,
                request.LastName,
                request.Phone,
                request.BirthDate,
                request.CountryCode,
                request.ProvinceCode,
                request.CityCode,
                request.AddressLine,
                request.HowHeard,
                request.ReferralCode),
            cancellationToken);
    }
}
