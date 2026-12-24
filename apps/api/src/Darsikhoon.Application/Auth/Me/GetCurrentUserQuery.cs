using MediatR;

namespace Darsikhoon.Application.Auth.Me;

public sealed record GetCurrentUserQuery : IRequest<CurrentUserDto?>;
