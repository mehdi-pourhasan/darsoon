namespace Darsikhoon.Application.Learners;

public sealed record LearnerWriteRequest(
    string FirstName,
    string LastName,
    DateOnly BirthDate,
    string Phone);
