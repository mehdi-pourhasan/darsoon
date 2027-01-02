using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Auth.ResendConfirmation;

public sealed class ResendConfirmationCommandHandler(IAuthService authService)
    : IRequestHandler<ResendConfirmationCommand, OperationResult>
{
    public Task<OperationResult> Handle(ResendConfirmationCommand request, CancellationToken cancellationToken)
    {
        return authService.ResendConfirmationAsync(cancellationToken);
    }
}
