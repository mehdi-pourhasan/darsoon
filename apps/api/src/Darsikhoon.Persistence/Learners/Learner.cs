namespace Darsikhoon.Persistence.Learners;

public sealed class Learner
{
    public Guid Id { get; set; }

    public Guid AccountUserId { get; set; }

    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;

    public DateOnly BirthDate { get; set; }

    public string Phone { get; set; } = string.Empty;

    public DateTimeOffset CreatedAt { get; set; }
}
