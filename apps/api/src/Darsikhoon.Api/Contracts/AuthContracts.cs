namespace Darsikhoon.Api.Contracts;

public sealed record RegisterHttpRequest(string Email, string Password, string DisplayName, string Role);

public sealed record LoginHttpRequest(string Email, string Password);
