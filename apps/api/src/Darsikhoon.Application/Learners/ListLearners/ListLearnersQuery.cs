using Darsikhoon.Application.Learners;
using MediatR;

namespace Darsikhoon.Application.Learners.ListLearners;

public sealed record ListLearnersQuery : IRequest<IReadOnlyList<LearnerDto>>;
