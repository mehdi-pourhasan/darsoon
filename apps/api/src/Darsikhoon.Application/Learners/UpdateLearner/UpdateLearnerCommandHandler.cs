using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Learners.UpdateLearner;

public sealed class UpdateLearnerCommandHandler(ILearnerService learnerService)
    : IRequestHandler<UpdateLearnerCommand, LearnerDto?>
{
    public Task<LearnerDto?> Handle(UpdateLearnerCommand request, CancellationToken cancellationToken)
    {
        return learnerService.UpdateAsync(
            request.LearnerId,
            new LearnerWriteRequest(request.FirstName, request.LastName, request.BirthDate, request.Phone),
            cancellationToken);
    }
}
