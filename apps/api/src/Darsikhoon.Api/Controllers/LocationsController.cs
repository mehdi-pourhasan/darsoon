using Darsikhoon.Application.Locations.ListCities;
using Darsikhoon.Application.Locations.ListCountries;
using Darsikhoon.Application.Locations.ListProvinces;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Darsikhoon.Api.Controllers;

[ApiController]
[AllowAnonymous]
[Route("api/locations")]
public sealed class LocationsController(IMediator mediator) : ControllerBase
{
    [HttpGet("countries")]
    public async Task<IActionResult> Countries(CancellationToken cancellationToken)
    {
        var countries = await mediator.Send(new ListCountriesQuery(), cancellationToken);
        return Ok(countries);
    }

    [HttpGet("countries/{countryCode}/provinces")]
    public async Task<IActionResult> Provinces(string countryCode, CancellationToken cancellationToken)
    {
        var provinces = await mediator.Send(new ListProvincesQuery(countryCode), cancellationToken);
        return Ok(provinces);
    }

    [HttpGet("countries/{countryCode}/provinces/{provinceCode}/cities")]
    public async Task<IActionResult> Cities(string countryCode, string provinceCode, CancellationToken cancellationToken)
    {
        var cities = await mediator.Send(new ListCitiesQuery(countryCode, provinceCode), cancellationToken);
        return Ok(cities);
    }
}
