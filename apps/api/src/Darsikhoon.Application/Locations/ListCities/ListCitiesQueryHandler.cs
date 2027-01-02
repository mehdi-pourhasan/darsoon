using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Locations.ListCities;

public sealed class ListCitiesQueryHandler(ILocationService locationService)
    : IRequestHandler<ListCitiesQuery, IReadOnlyList<LocationDto>>
{
    public Task<IReadOnlyList<LocationDto>> Handle(ListCitiesQuery request, CancellationToken cancellationToken)
    {
        return locationService.ListCitiesAsync(request.CountryCode, request.ProvinceCode, cancellationToken);
    }
}
