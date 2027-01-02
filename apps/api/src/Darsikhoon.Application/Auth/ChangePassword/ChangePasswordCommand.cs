using Darsikhoon.Application.Auth;
using MediatR;

namespace Darsikhoon.Application.Auth.ChangePassword;

public sealed record ChangePasswordCommand(string CurrentPassword, string NewPassword) : IRequest<OperationResult>;
