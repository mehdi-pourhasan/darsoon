namespace Darsikhoon.Application.Auth;

public sealed record OperationResult(bool Succeeded, string? Error)
{
    public static OperationResult Ok() => new(true, null);

    public static OperationResult Fail(string error) => new(false, error);
}
