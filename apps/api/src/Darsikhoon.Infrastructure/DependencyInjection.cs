using Darsikhoon.Application.Abstractions;
using Darsikhoon.Domain;
using Darsikhoon.Infrastructure.Account;
using Darsikhoon.Infrastructure.Auth;
using Darsikhoon.Infrastructure.Email;
using Darsikhoon.Infrastructure.Learners;
using Darsikhoon.Infrastructure.Locations;
using Darsikhoon.Infrastructure.Storage;
using Darsikhoon.Persistence;
using Darsikhoon.Persistence.Identity;
using Darsikhoon.Persistence.Locations;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

namespace Darsikhoon.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration,
        IHostEnvironment environment)
    {
        services.Configure<SmtpOptions>(configuration.GetSection(SmtpOptions.SectionName));
        services.Configure<FileStorageOptions>(configuration.GetSection(FileStorageOptions.SectionName));
        services.Configure<WebOptions>(configuration.GetSection(WebOptions.SectionName));

        var testingDatabase = $"darsikhoon-tests-{Guid.NewGuid():N}";
        services.AddDbContext<AppDbContext>(options =>
        {
            if (environment.IsEnvironment("Testing"))
            {
                options.UseInMemoryDatabase(testingDatabase);
            }
            else
            {
                options.UseNpgsql(configuration.GetConnectionString("Default"));
            }
        });

        services
            .AddIdentity<ApplicationUser, IdentityRole<Guid>>(identity =>
            {
                identity.Password.RequiredLength = 8;
                identity.Password.RequireNonAlphanumeric = false;
                identity.User.RequireUniqueEmail = true;
                identity.SignIn.RequireConfirmedEmail = false;
            })
            .AddEntityFrameworkStores<AppDbContext>()
            .AddDefaultTokenProviders();

        services.ConfigureApplicationCookie(cookie =>
        {
            cookie.Cookie.Name = "darsikhoon.auth";
            cookie.Cookie.HttpOnly = true;
            cookie.Cookie.SameSite = SameSiteMode.Lax;
            cookie.Cookie.SecurePolicy = CookieSecurePolicy.SameAsRequest;
            cookie.SlidingExpiration = true;
            cookie.Events.OnRedirectToLogin = context =>
            {
                context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                return Task.CompletedTask;
            };
            cookie.Events.OnRedirectToAccessDenied = context =>
            {
                context.Response.StatusCode = StatusCodes.Status403Forbidden;
                return Task.CompletedTask;
            };
        });

        services.AddAuthorization(options =>
        {
            options.AddPolicy(
                AuthorizationPolicies.ConfirmedEmail,
                policy => policy.RequireAuthenticatedUser().AddRequirements(new ConfirmedEmailRequirement()));
        });

        services.AddHttpContextAccessor();
        services.AddScoped<CurrentUserAccessor>();
        services.AddScoped<IAuthorizationHandler, ConfirmedEmailHandler>();
        services.AddScoped<IAuthService, IdentityAuthService>();
        services.AddScoped<IAccountService, AccountService>();
        services.AddScoped<ILearnerService, LearnerService>();
        services.AddScoped<ILocationService, LocationService>();
        services.AddScoped<IEmailSender, SmtpEmailSender>();
        services.AddSingleton<IFileStorage, LocalFileStorage>();
        services.AddHealthChecks().AddDbContextCheck<AppDbContext>();

        return services;
    }

    public static async Task SeedAsync(
        this IServiceProvider services,
        IConfiguration configuration,
        bool seedIdentity)
    {
        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        if (db.Database.IsRelational())
        {
            await db.Database.MigrateAsync();
        }
        else
        {
            await db.Database.EnsureCreatedAsync();
        }

        await SeedLocationsAsync(db);

        var roles = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole<Guid>>>();
        foreach (var role in AppRoles.All)
        {
            if (!await roles.RoleExistsAsync(role))
            {
                await roles.CreateAsync(new IdentityRole<Guid>(role));
            }
        }

        if (!seedIdentity)
        {
            return;
        }

        var email = configuration["Seed:AdminEmail"] ?? "admin@darsikhoon.local";
        var password = configuration["Seed:AdminPassword"] ?? "ChangeMe_Admin_123!";
        var users = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
        var admin = await users.FindByEmailAsync(email);
        if (admin is null)
        {
            admin = new ApplicationUser
            {
                Id = Guid.NewGuid(),
                UserName = email,
                Email = email,
                FirstName = "Darsikhoon",
                LastName = "Admin",
                DisplayName = "Darsikhoon Admin",
                CreatedAt = DateTimeOffset.UtcNow,
                EmailConfirmed = true
            };
            var created = await users.CreateAsync(admin, password);
            if (!created.Succeeded)
            {
                throw new InvalidOperationException(string.Join(" ", created.Errors.Select(e => e.Description)));
            }
        }
        else if (string.IsNullOrWhiteSpace(admin.FirstName))
        {
            admin.FirstName = "Darsikhoon";
            admin.LastName = "Admin";
            await users.UpdateAsync(admin);
        }

        if (!await users.IsInRoleAsync(admin, AppRoles.Admin))
        {
            await users.AddToRoleAsync(admin, AppRoles.Admin);
        }
    }

    private static async Task SeedLocationsAsync(AppDbContext db)
    {
        if (await db.Countries.AnyAsync())
        {
            return;
        }

        db.Countries.AddRange(LocationSeedData.Countries);
        db.Provinces.AddRange(LocationSeedData.Provinces);
        db.Cities.AddRange(LocationSeedData.Cities);
        await db.SaveChangesAsync();
    }
}
