using Darsikhoon.Application.Abstractions;
using Darsikhoon.Application.Learners;
using Darsikhoon.Infrastructure.Auth;
using Darsikhoon.Persistence;
using Darsikhoon.Persistence.Learners;
using Microsoft.EntityFrameworkCore;

namespace Darsikhoon.Infrastructure.Learners;

public sealed class LearnerService(AppDbContext db, CurrentUserAccessor currentUser) : ILearnerService
{
    public async Task<IReadOnlyList<LearnerDto>> ListAsync(CancellationToken cancellationToken)
    {
        var user = await currentUser.GetAsync();
        if (user is null)
        {
            return [];
        }

        return await db.Learners
            .Where(x => x.AccountUserId == user.Id)
            .OrderBy(x => x.CreatedAt)
            .Select(x => new LearnerDto(x.Id, x.FirstName, x.LastName, x.BirthDate, x.Phone))
            .ToListAsync(cancellationToken);
    }

    public async Task<LearnerDto?> GetAsync(Guid learnerId, CancellationToken cancellationToken)
    {
        var learner = await FindOwnedAsync(learnerId, cancellationToken);
        return learner is null ? null : ToDto(learner);
    }

    public async Task<LearnerDto?> CreateAsync(LearnerWriteRequest request, CancellationToken cancellationToken)
    {
        var user = await currentUser.GetAsync();
        if (user is null)
        {
            return null;
        }

        var learner = new Learner
        {
            Id = Guid.NewGuid(),
            AccountUserId = user.Id,
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            BirthDate = request.BirthDate,
            Phone = request.Phone.Trim(),
            CreatedAt = DateTimeOffset.UtcNow
        };
        db.Learners.Add(learner);
        await db.SaveChangesAsync(cancellationToken);
        return ToDto(learner);
    }

    public async Task<LearnerDto?> UpdateAsync(
        Guid learnerId,
        LearnerWriteRequest request,
        CancellationToken cancellationToken)
    {
        var learner = await FindOwnedAsync(learnerId, cancellationToken);
        if (learner is null)
        {
            return null;
        }

        learner.FirstName = request.FirstName.Trim();
        learner.LastName = request.LastName.Trim();
        learner.BirthDate = request.BirthDate;
        learner.Phone = request.Phone.Trim();
        await db.SaveChangesAsync(cancellationToken);
        return ToDto(learner);
    }

    public async Task<bool> DeleteAsync(Guid learnerId, CancellationToken cancellationToken)
    {
        var learner = await FindOwnedAsync(learnerId, cancellationToken);
        if (learner is null)
        {
            return false;
        }

        db.Learners.Remove(learner);
        await db.SaveChangesAsync(cancellationToken);
        return true;
    }

    private async Task<Learner?> FindOwnedAsync(Guid learnerId, CancellationToken cancellationToken)
    {
        var user = await currentUser.GetAsync();
        if (user is null)
        {
            return null;
        }

        return await db.Learners.FirstOrDefaultAsync(
            x => x.Id == learnerId && x.AccountUserId == user.Id,
            cancellationToken);
    }

    private static LearnerDto ToDto(Learner learner) =>
        new(learner.Id, learner.FirstName, learner.LastName, learner.BirthDate, learner.Phone);
}
