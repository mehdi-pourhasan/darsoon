using Darsikhoon.Application.Auth;
using MediatR;

namespace Darsikhoon.Application.Auth.ConfirmEmail;

public sealed record ConfirmEmailCommand(Guid UserId, string Token) : IRequest<OperationResult>;
