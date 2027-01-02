using Darsikhoon.Application.Auth;
using MediatR;

namespace Darsikhoon.Application.Auth.ResetPassword;

public sealed record ResetPasswordCommand(string Email, string Token, string NewPassword) : IRequest<OperationResult>;
