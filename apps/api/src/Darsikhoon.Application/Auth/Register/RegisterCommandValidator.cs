using Darsikhoon.Domain;
using FluentValidation;

namespace Darsikhoon.Application.Auth.Register;

public sealed class RegisterCommandValidator : AbstractValidator<RegisterCommand>
{
    public RegisterCommandValidator()
    {
        RuleFor(x => x.Email).NotEmpty().EmailAddress();
        RuleFor(x => x.Password).NotEmpty().MinimumLength(8);
        RuleFor(x => x.FirstName).NotEmpty().MaximumLength(40);
        RuleFor(x => x.LastName).NotEmpty().MaximumLength(40);
        RuleFor(x => x.Phone).NotEmpty().MinimumLength(8).MaximumLength(20);
        RuleFor(x => x.BirthDate).LessThan(DateOnly.FromDateTime(DateTime.UtcNow));
        RuleFor(x => x.CountryCode).NotEmpty().Length(2);
        RuleFor(x => x.ProvinceCode).NotEmpty().MaximumLength(40);
        RuleFor(x => x.CityCode).NotEmpty().MaximumLength(40);
        RuleFor(x => x.AddressLine).NotEmpty().MaximumLength(200);
        RuleFor(x => x.HowHeard)
            .Must(value => HowHeardSources.All.Contains(value))
            .WithMessage("How heard must be a known source.");
        RuleFor(x => x.ReferralCode).MaximumLength(40);
    }
}
