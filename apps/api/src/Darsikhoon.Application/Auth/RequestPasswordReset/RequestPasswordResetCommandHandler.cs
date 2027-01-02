using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Auth.RequestPasswordReset;

public sealed class RequestPasswordResetCommandHandler(IAuthService authService)
    : IRequestHandler<RequestPasswordResetCommand>
{
    public Task Handle(RequestPasswordResetCommand request, CancellationToken cancellationToken)
    {
        return authService.RequestPasswordResetAsync(request.Email, cancellationToken);
    }
}
