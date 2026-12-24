namespace Darsikhoon.Application.Abstractions;

public interface IFileStorage
{
    Task<StoredFile> SaveAsync(Stream content, string fileName, string contentType, CancellationToken cancellationToken);
    Task<Stream?> OpenReadAsync(string storedName, CancellationToken cancellationToken);
}

public sealed record StoredFile(string StoredName, string OriginalFileName, string ContentType, long Size);
