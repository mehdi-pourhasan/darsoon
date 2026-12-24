using Darsikhoon.Domain;
using FluentValidation;

namespace Darsikhoon.Application.Auth.Register;

public sealed class RegisterCommandValidator : AbstractValidator<RegisterCommand>
{
    public RegisterCommandValidator()
    {
        RuleFor(x => x.Email).NotEmpty().EmailAddress();
        RuleFor(x => x.Password).NotEmpty().MinimumLength(8);
        RuleFor(x => x.DisplayName).NotEmpty().MaximumLength(80);
        RuleFor(x => x.Role)
            .Must(role => role is AppRoles.Payer or AppRoles.Tutor)
            .WithMessage("Role must be Payer or Tutor.");
    }
}
