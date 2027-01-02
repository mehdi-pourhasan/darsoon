using Darsikhoon.Application.Abstractions;
using Darsikhoon.Application.Auth;
using MediatR;

namespace Darsikhoon.Application.Account.SavePhoto;

public sealed class SavePhotoCommandHandler(IAccountService accountService)
    : IRequestHandler<SavePhotoCommand, OperationResult>
{
    public Task<OperationResult> Handle(SavePhotoCommand request, CancellationToken cancellationToken)
    {
        return accountService.SavePhotoAsync(
            request.Content,
            request.FileName,
            request.ContentType,
            request.Size,
            cancellationToken);
    }
}
