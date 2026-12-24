using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Auth.Login;

public sealed class LoginCommandHandler(IAuthService authService)
    : IRequestHandler<LoginCommand, AuthResult>
{
    public Task<AuthResult> Handle(LoginCommand request, CancellationToken cancellationToken)
    {
        return authService.LoginAsync(new LoginRequest(request.Email, request.Password), cancellationToken);
    }
}
