using Darsikhoon.Application.Account;
using MediatR;

namespace Darsikhoon.Application.Account.GetPhoto;

public sealed record GetPhotoQuery : IRequest<ProfilePhotoDto?>;
