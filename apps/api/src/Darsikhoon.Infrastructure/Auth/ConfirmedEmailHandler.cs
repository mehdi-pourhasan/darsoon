using Darsikhoon.Persistence.Identity;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;

namespace Darsikhoon.Infrastructure.Auth;

public sealed class ConfirmedEmailHandler(UserManager<ApplicationUser> userManager)
    : AuthorizationHandler<ConfirmedEmailRequirement>
{
    protected override async Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        ConfirmedEmailRequirement requirement)
    {
        if (context.User.Identity?.IsAuthenticated != true)
        {
            return;
        }

        var user = await userManager.GetUserAsync(context.User);
        if (user?.EmailConfirmed == true)
        {
            context.Succeed(requirement);
        }
    }
}
