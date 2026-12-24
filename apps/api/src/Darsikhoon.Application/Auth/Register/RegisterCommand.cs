using Darsikhoon.Application.Auth;
using MediatR;

namespace Darsikhoon.Application.Auth.Register;

public sealed record RegisterCommand(string Email, string Password, string DisplayName, string Role)
    : IRequest<AuthResult>;
