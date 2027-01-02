using Darsikhoon.Application.Learners;
using MediatR;

namespace Darsikhoon.Application.Learners.UpdateLearner;

public sealed record UpdateLearnerCommand(
    Guid LearnerId,
    string FirstName,
    string LastName,
    DateOnly BirthDate,
    string Phone) : IRequest<LearnerDto?>;
