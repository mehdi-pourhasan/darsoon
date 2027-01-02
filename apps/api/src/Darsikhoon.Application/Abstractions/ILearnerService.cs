using Darsikhoon.Application.Auth;
using Darsikhoon.Application.Learners;

namespace Darsikhoon.Application.Abstractions;

public interface ILearnerService
{
    Task<IReadOnlyList<LearnerDto>> ListAsync(CancellationToken cancellationToken);
    Task<LearnerDto?> GetAsync(Guid learnerId, CancellationToken cancellationToken);
    Task<LearnerDto?> CreateAsync(LearnerWriteRequest request, CancellationToken cancellationToken);
    Task<LearnerDto?> UpdateAsync(Guid learnerId, LearnerWriteRequest request, CancellationToken cancellationToken);
    Task<bool> DeleteAsync(Guid learnerId, CancellationToken cancellationToken);
}
