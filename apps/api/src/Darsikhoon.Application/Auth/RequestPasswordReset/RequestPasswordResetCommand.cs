using MediatR;

namespace Darsikhoon.Application.Auth.RequestPasswordReset;

public sealed record RequestPasswordResetCommand(string Email) : IRequest;
