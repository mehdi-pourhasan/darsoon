using Microsoft.AspNetCore.Identity;

namespace Darsikhoon.Persistence.Identity;

public sealed class ApplicationUser : IdentityUser<Guid>
{
    public string DisplayName { get; set; } = string.Empty;

    public DateTimeOffset CreatedAt { get; set; }
}
