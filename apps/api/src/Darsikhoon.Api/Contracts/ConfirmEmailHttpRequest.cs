namespace Darsikhoon.Api.Contracts;

public sealed record ConfirmEmailHttpRequest(Guid UserId, string Token);
