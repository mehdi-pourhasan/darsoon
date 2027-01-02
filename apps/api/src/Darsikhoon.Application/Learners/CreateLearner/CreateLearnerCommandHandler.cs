using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Learners.CreateLearner;

public sealed class CreateLearnerCommandHandler(ILearnerService learnerService)
    : IRequestHandler<CreateLearnerCommand, LearnerDto?>
{
    public Task<LearnerDto?> Handle(CreateLearnerCommand request, CancellationToken cancellationToken)
    {
        return learnerService.CreateAsync(
            new LearnerWriteRequest(request.FirstName, request.LastName, request.BirthDate, request.Phone),
            cancellationToken);
    }
}
