using Darsikhoon.Application.Abstractions;
using Darsikhoon.Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Darsikhoon.Api.Controllers;

[ApiController]
[Authorize(Policy = AuthorizationPolicies.ConfirmedEmail)]
[Route("api/files")]
public sealed class FilesController(IFileStorage storage) : ControllerBase
{
    [HttpPost]
    [RequestSizeLimit(20_000_000)]
    public async Task<IActionResult> Upload(IFormFile file, CancellationToken cancellationToken)
    {
        if (file.Length == 0)
        {
            return BadRequest(new { error = "File is empty." });
        }

        await using var stream = file.OpenReadStream();
        var stored = await storage.SaveAsync(stream, file.FileName, file.ContentType, cancellationToken);
        return Ok(stored);
    }
}
