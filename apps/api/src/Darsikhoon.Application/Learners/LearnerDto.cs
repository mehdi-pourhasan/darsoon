namespace Darsikhoon.Application.Learners;

public sealed record LearnerDto(
    Guid Id,
    string FirstName,
    string LastName,
    DateOnly BirthDate,
    string Phone);
