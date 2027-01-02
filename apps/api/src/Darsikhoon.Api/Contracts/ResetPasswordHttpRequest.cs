namespace Darsikhoon.Api.Contracts;

public sealed record ResetPasswordHttpRequest(string Email, string Token, string NewPassword);
