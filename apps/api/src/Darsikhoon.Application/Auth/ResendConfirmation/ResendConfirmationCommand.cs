using Darsikhoon.Application.Auth;
using MediatR;

namespace Darsikhoon.Application.Auth.ResendConfirmation;

public sealed record ResendConfirmationCommand : IRequest<OperationResult>;
