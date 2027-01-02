using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Auth.ConfirmEmail;

public sealed class ConfirmEmailCommandHandler(IAuthService authService)
    : IRequestHandler<ConfirmEmailCommand, OperationResult>
{
    public Task<OperationResult> Handle(ConfirmEmailCommand request, CancellationToken cancellationToken)
    {
        return authService.ConfirmEmailAsync(request.UserId, request.Token, cancellationToken);
    }
}
