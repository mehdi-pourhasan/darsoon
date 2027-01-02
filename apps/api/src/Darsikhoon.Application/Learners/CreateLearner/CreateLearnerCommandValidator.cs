using FluentValidation;

namespace Darsikhoon.Application.Learners.CreateLearner;

public sealed class CreateLearnerCommandValidator : AbstractValidator<CreateLearnerCommand>
{
    public CreateLearnerCommandValidator()
    {
        RuleFor(x => x.FirstName).NotEmpty().MaximumLength(40);
        RuleFor(x => x.LastName).NotEmpty().MaximumLength(40);
        RuleFor(x => x.BirthDate).LessThan(DateOnly.FromDateTime(DateTime.UtcNow));
        RuleFor(x => x.Phone).NotEmpty().MinimumLength(8).MaximumLength(20);
    }
}
