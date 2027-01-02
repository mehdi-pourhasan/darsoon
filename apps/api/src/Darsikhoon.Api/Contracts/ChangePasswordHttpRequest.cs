namespace Darsikhoon.Api.Contracts;

public sealed record ChangePasswordHttpRequest(string CurrentPassword, string NewPassword);
