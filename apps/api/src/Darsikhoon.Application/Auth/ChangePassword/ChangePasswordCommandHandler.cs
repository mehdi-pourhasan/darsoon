using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Auth.ChangePassword;

public sealed class ChangePasswordCommandHandler(IAuthService authService)
    : IRequestHandler<ChangePasswordCommand, OperationResult>
{
    public Task<OperationResult> Handle(ChangePasswordCommand request, CancellationToken cancellationToken)
    {
        return authService.ChangePasswordAsync(request.CurrentPassword, request.NewPassword, cancellationToken);
    }
}
