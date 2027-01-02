using Darsikhoon.Application.Account;
using MediatR;

namespace Darsikhoon.Application.Account.GetProfile;

public sealed record GetProfileQuery : IRequest<AccountProfileDto?>;
