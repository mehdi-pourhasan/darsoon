using Darsikhoon.Application.Learners;
using MediatR;

namespace Darsikhoon.Application.Learners.GetLearner;

public sealed record GetLearnerQuery(Guid LearnerId) : IRequest<LearnerDto?>;
