namespace Darsikhoon.Application.Auth;

public sealed record CurrentUserDto(
    Guid Id,
    string Email,
    string DisplayName,
    string FirstName,
    string LastName,
    bool EmailConfirmed,
    IReadOnlyList<string> Roles);
