using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Learners.GetLearner;

public sealed class GetLearnerQueryHandler(ILearnerService learnerService)
    : IRequestHandler<GetLearnerQuery, LearnerDto?>
{
    public Task<LearnerDto?> Handle(GetLearnerQuery request, CancellationToken cancellationToken)
    {
        return learnerService.GetAsync(request.LearnerId, cancellationToken);
    }
}
