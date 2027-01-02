using Darsikhoon.Application.Account;
using Darsikhoon.Application.Auth;

namespace Darsikhoon.Application.Abstractions;

public interface IAccountService
{
    Task<AccountProfileDto?> GetProfileAsync(CancellationToken cancellationToken);
    Task<OperationResult> UpdateProfileAsync(UpdateProfileRequest request, CancellationToken cancellationToken);
    Task<OperationResult> SavePhotoAsync(Stream content, string fileName, string contentType, long size, CancellationToken cancellationToken);
    Task<ProfilePhotoDto?> OpenPhotoAsync(CancellationToken cancellationToken);
}
