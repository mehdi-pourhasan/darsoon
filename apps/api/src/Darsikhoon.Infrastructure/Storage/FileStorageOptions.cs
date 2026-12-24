namespace Darsikhoon.Infrastructure.Storage;

public sealed class FileStorageOptions
{
    public const string SectionName = "FileStorage";

    public string Provider { get; set; } = "Local";

    public string Root { get; set; } = "uploads";
}
