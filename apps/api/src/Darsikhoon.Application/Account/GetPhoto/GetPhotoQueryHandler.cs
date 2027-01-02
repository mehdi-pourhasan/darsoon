using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Account.GetPhoto;

public sealed class GetPhotoQueryHandler(IAccountService accountService)
    : IRequestHandler<GetPhotoQuery, ProfilePhotoDto?>
{
    public Task<ProfilePhotoDto?> Handle(GetPhotoQuery request, CancellationToken cancellationToken)
    {
        return accountService.OpenPhotoAsync(cancellationToken);
    }
}
