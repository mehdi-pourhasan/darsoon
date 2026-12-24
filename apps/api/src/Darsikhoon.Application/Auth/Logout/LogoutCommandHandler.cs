using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Auth.Logout;

public sealed class LogoutCommandHandler(IAuthService authService) : IRequestHandler<LogoutCommand>
{
    public Task Handle(LogoutCommand request, CancellationToken cancellationToken)
    {
        return authService.LogoutAsync(cancellationToken);
    }
}
