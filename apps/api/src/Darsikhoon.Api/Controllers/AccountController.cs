using Darsikhoon.Api.Contracts;
using Darsikhoon.Application.Account.GetPhoto;
using Darsikhoon.Application.Account.GetProfile;
using Darsikhoon.Application.Account.SavePhoto;
using Darsikhoon.Application.Account.UpdateProfile;
using Darsikhoon.Domain;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Darsikhoon.Api.Controllers;

[ApiController]
[Authorize(Policy = AuthorizationPolicies.ConfirmedEmail)]
[Route("api/account")]
public sealed class AccountController(IMediator mediator) : ControllerBase
{
    [HttpGet("profile")]
    public async Task<IActionResult> Profile(CancellationToken cancellationToken)
    {
        var profile = await mediator.Send(new GetProfileQuery(), cancellationToken);
        return profile is null ? Unauthorized() : Ok(profile);
    }

    [HttpPut("profile")]
    public async Task<IActionResult> UpdateProfile(UpdateProfileHttpRequest request, CancellationToken cancellationToken)
    {
        var result = await mediator.Send(
            new UpdateProfileCommand(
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
        return result.Succeeded ? NoContent() : BadRequest(new { error = result.Error });
    }

    [HttpGet("photo")]
    public async Task<IActionResult> Photo(CancellationToken cancellationToken)
    {
        var photo = await mediator.Send(new GetPhotoQuery(), cancellationToken);
        return photo is null ? NotFound() : File(photo.Content, photo.ContentType);
    }

    [HttpPost("photo")]
    [RequestSizeLimit(2_000_000)]
    public async Task<IActionResult> UploadPhoto(IFormFile file, CancellationToken cancellationToken)
    {
        if (file.Length == 0)
        {
            return BadRequest(new { error = "Photo is empty." });
        }

        await using var stream = file.OpenReadStream();
        var result = await mediator.Send(
            new SavePhotoCommand(stream, file.FileName, file.ContentType, file.Length),
            cancellationToken);
        return result.Succeeded ? NoContent() : BadRequest(new { error = result.Error });
    }
}
