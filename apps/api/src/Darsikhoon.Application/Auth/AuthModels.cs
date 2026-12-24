namespace Darsikhoon.Application.Auth;

public sealed record RegisterRequest(string Email, string Password, string DisplayName, string Role);

public sealed record LoginRequest(string Email, string Password);

public sealed record CurrentUserDto(Guid Id, string Email, string DisplayName, IReadOnlyList<string> Roles);

public sealed record AuthResult(bool Succeeded, CurrentUserDto? User, string? Error)
{
    public static AuthResult Ok(CurrentUserDto user) => new(true, user, null);

    public static AuthResult Fail(string error) => new(false, null, error);
}
