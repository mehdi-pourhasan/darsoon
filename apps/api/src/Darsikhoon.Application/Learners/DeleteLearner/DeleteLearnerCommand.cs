using MediatR;

namespace Darsikhoon.Application.Learners.DeleteLearner;

public sealed record DeleteLearnerCommand(Guid LearnerId) : IRequest<bool>;
