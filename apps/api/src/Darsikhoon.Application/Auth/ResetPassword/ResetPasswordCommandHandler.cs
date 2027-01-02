using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Auth.ResetPassword;

public sealed class ResetPasswordCommandHandler(IAuthService authService)
    : IRequestHandler<ResetPasswordCommand, OperationResult>
{
    public Task<OperationResult> Handle(ResetPasswordCommand request, CancellationToken cancellationToken)
    {
        return authService.ResetPasswordAsync(request.Email, request.Token, request.NewPassword, cancellationToken);
    }
}
