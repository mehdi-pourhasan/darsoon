using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Learners.DeleteLearner;

public sealed class DeleteLearnerCommandHandler(ILearnerService learnerService)
    : IRequestHandler<DeleteLearnerCommand, bool>
{
    public Task<bool> Handle(DeleteLearnerCommand request, CancellationToken cancellationToken)
    {
        return learnerService.DeleteAsync(request.LearnerId, cancellationToken);
    }
}
