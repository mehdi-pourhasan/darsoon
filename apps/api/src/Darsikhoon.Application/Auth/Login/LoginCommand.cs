using MediatR;

namespace Darsikhoon.Application.Auth.Login;

public sealed record LoginCommand(string Email, string Password) : IRequest<AuthResult>;
