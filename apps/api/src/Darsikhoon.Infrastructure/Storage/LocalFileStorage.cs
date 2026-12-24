using Darsikhoon.Application.Abstractions;
using Microsoft.Extensions.Options;

namespace Darsikhoon.Infrastructure.Storage;

public sealed class LocalFileStorage(IOptions<FileStorageOptions> options) : IFileStorage
{
    public async Task<StoredFile> SaveAsync(
        Stream content,
        string fileName,
        string contentType,
        CancellationToken cancellationToken)
    {
        var root = Path.GetFullPath(options.Value.Root);
        Directory.CreateDirectory(root);

        var storedName = $"{Guid.NewGuid():N}{Path.GetExtension(fileName)}";
        var path = Path.Combine(root, storedName);
        await using var output = File.Create(path);
        await content.CopyToAsync(output, cancellationToken);

        return new StoredFile(storedName, Path.GetFileName(fileName), contentType, output.Length);
    }

    public Task<Stream?> OpenReadAsync(string storedName, CancellationToken cancellationToken)
    {
        var root = Path.GetFullPath(options.Value.Root);
        var path = Path.Combine(root, Path.GetFileName(storedName));
        if (!File.Exists(path))
        {
            return Task.FromResult<Stream?>(null);
        }

        Stream stream = File.OpenRead(path);
        return Task.FromResult<Stream?>(stream);
    }
}
