using Darsikhoon.Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Darsikhoon.Api.Controllers;

[ApiController]
[Authorize(Roles = AppRoles.Admin)]
[Route("api/admin")]
public sealed class AdminController : ControllerBase
{
    [HttpGet("tutors")]
    public IActionResult Tutors()
    {
        return Ok(Array.Empty<object>());
    }
}
