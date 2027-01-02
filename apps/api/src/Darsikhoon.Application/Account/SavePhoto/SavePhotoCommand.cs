using Darsikhoon.Application.Auth;
using MediatR;

namespace Darsikhoon.Application.Account.SavePhoto;

public sealed record SavePhotoCommand(Stream Content, string FileName, string ContentType, long Size)
    : IRequest<OperationResult>;
