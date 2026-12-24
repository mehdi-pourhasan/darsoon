using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Auth.Register;

public sealed class RegisterCommandHandler(IAuthService authService)
    : IRequestHandler<RegisterCommand, AuthResult>
{
    public Task<AuthResult> Handle(RegisterCommand request, CancellationToken cancellationToken)
    {
        return authService.RegisterAsync(
            new RegisterRequest(request.Email, request.Password, request.DisplayName, request.Role),
            cancellationToken);
    }
}
