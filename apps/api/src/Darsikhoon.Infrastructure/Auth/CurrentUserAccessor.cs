using Darsikhoon.Persistence.Identity;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;

namespace Darsikhoon.Infrastructure.Auth;

public sealed class CurrentUserAccessor(
    UserManager<ApplicationUser> userManager,
    IHttpContextAccessor httpContextAccessor)
{
    public Task<ApplicationUser?> GetAsync()
    {
        var principal = httpContextAccessor.HttpContext?.User;
        return principal is null ? Task.FromResult<ApplicationUser?>(null) : userManager.GetUserAsync(principal);
    }
}
