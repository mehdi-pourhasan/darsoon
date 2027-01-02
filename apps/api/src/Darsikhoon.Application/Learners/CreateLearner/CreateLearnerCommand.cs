using Darsikhoon.Application.Learners;
using MediatR;

namespace Darsikhoon.Application.Learners.CreateLearner;

public sealed record CreateLearnerCommand(string FirstName, string LastName, DateOnly BirthDate, string Phone)
    : IRequest<LearnerDto?>;
