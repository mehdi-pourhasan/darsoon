namespace Darsikhoon.Infrastructure.Email;

public sealed class WebOptions
{
    public const string SectionName = "Web";

    public string PublicBaseUrl { get; set; } = "http://localhost:3000";
}
