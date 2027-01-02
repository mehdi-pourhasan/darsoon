using FluentValidation;

namespace Darsikhoon.Application.Learners.UpdateLearner;

public sealed class UpdateLearnerCommandValidator : AbstractValidator<UpdateLearnerCommand>
{
    public UpdateLearnerCommandValidator()
    {
        RuleFor(x => x.LearnerId).NotEmpty();
        RuleFor(x => x.FirstName).NotEmpty().MaximumLength(40);
        RuleFor(x => x.LastName).NotEmpty().MaximumLength(40);
        RuleFor(x => x.BirthDate).LessThan(DateOnly.FromDateTime(DateTime.UtcNow));
        RuleFor(x => x.Phone).NotEmpty().MinimumLength(8).MaximumLength(20);
    }
}
