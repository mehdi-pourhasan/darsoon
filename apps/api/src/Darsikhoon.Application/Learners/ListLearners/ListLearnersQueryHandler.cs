using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Learners.ListLearners;

public sealed class ListLearnersQueryHandler(ILearnerService learnerService)
    : IRequestHandler<ListLearnersQuery, IReadOnlyList<LearnerDto>>
{
    public Task<IReadOnlyList<LearnerDto>> Handle(ListLearnersQuery request, CancellationToken cancellationToken)
    {
        return learnerService.ListAsync(cancellationToken);
    }
}
