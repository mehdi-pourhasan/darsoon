using Darsikhoon.Api.Contracts;
using Darsikhoon.Application.Auth.ChangePassword;
using Darsikhoon.Application.Auth.ConfirmEmail;
using Darsikhoon.Application.Auth.Login;
using Darsikhoon.Application.Auth.Logout;
using Darsikhoon.Application.Auth.Me;
using Darsikhoon.Application.Auth.Register;
using Darsikhoon.Application.Auth.RequestPasswordReset;
using Darsikhoon.Application.Auth.ResendConfirmation;
using Darsikhoon.Application.Auth.ResetPassword;
using Darsikhoon.Domain;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Darsikhoon.Api.Controllers;

[ApiController]
[Route("api/auth")]
public sealed class AuthController(IMediator mediator) : ControllerBase
{
    [HttpPost("register")]
    [AllowAnonymous]
    public async Task<IActionResult> Register(RegisterHttpRequest request, CancellationToken cancellationToken)
    {
        var result = await mediator.Send(
            new RegisterCommand(
                request.Email,
                request.Password,
                request.FirstName,
                request.LastName,
                request.Phone,
                request.BirthDate,
                request.CountryCode,
                request.ProvinceCode,
                request.CityCode,
                request.AddressLine,
                request.HowHeard,
                request.ReferralCode),
            cancellationToken);
        return result.Succeeded ? Ok(result.User) : BadRequest(new { error = result.Error });
    }

    [HttpPost("login")]
    [AllowAnonymous]
    public async Task<IActionResult> Login(LoginHttpRequest request, CancellationToken cancellationToken)
    {
        var result = await mediator.Send(new LoginCommand(request.Email, request.Password), cancellationToken);
        return result.Succeeded ? Ok(result.User) : Unauthorized(new { error = result.Error });
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout(CancellationToken cancellationToken)
    {
        await mediator.Send(new LogoutCommand(), cancellationToken);
        return NoContent();
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<IActionResult> Me(CancellationToken cancellationToken)
    {
        var user = await mediator.Send(new GetCurrentUserQuery(), cancellationToken);
        return user is null ? Unauthorized() : Ok(user);
    }

    [HttpPost("confirm-email")]
    [AllowAnonymous]
    public async Task<IActionResult> ConfirmEmail(ConfirmEmailHttpRequest request, CancellationToken cancellationToken)
    {
        var result = await mediator.Send(new ConfirmEmailCommand(request.UserId, request.Token), cancellationToken);
        return result.Succeeded ? NoContent() : BadRequest(new { error = result.Error });
    }

    [HttpPost("resend-confirmation")]
    [Authorize]
    public async Task<IActionResult> ResendConfirmation(CancellationToken cancellationToken)
    {
        var result = await mediator.Send(new ResendConfirmationCommand(), cancellationToken);
        return result.Succeeded ? NoContent() : BadRequest(new { error = result.Error });
    }

    [HttpPost("request-password-reset")]
    [AllowAnonymous]
    public async Task<IActionResult> RequestPasswordReset(
        RequestPasswordResetHttpRequest request,
        CancellationToken cancellationToken)
    {
        await mediator.Send(new RequestPasswordResetCommand(request.Email), cancellationToken);
        return NoContent();
    }

    [HttpPost("reset-password")]
    [AllowAnonymous]
    public async Task<IActionResult> ResetPassword(ResetPasswordHttpRequest request, CancellationToken cancellationToken)
    {
        var result = await mediator.Send(
            new ResetPasswordCommand(request.Email, request.Token, request.NewPassword),
            cancellationToken);
        return result.Succeeded ? NoContent() : BadRequest(new { error = result.Error });
    }

    [HttpPost("change-password")]
    [Authorize(Policy = AuthorizationPolicies.ConfirmedEmail)]
    public async Task<IActionResult> ChangePassword(
        ChangePasswordHttpRequest request,
        CancellationToken cancellationToken)
    {
        var result = await mediator.Send(
            new ChangePasswordCommand(request.CurrentPassword, request.NewPassword),
            cancellationToken);
        return result.Succeeded ? NoContent() : BadRequest(new { error = result.Error });
    }
}
