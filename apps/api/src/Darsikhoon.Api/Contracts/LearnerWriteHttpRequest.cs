namespace Darsikhoon.Api.Contracts;

public sealed record LearnerWriteHttpRequest(string FirstName, string LastName, DateOnly BirthDate, string Phone);
