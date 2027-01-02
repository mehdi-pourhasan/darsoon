using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Account.GetProfile;

public sealed class GetProfileQueryHandler(IAccountService accountService)
    : IRequestHandler<GetProfileQuery, AccountProfileDto?>
{
    public Task<AccountProfileDto?> Handle(GetProfileQuery request, CancellationToken cancellationToken)
    {
        return accountService.GetProfileAsync(cancellationToken);
    }
}
