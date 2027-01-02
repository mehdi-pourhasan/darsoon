namespace Darsikhoon.Application.Auth;

public sealed record AuthResult(bool Succeeded, CurrentUserDto? User, string? Error)
{
    public static AuthResult Ok(CurrentUserDto user) => new(true, user, null);

    public static AuthResult Fail(string error) => new(false, null, error);
}
