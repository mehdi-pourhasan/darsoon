using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Locations.ListCountries;

public sealed class ListCountriesQueryHandler(ILocationService locationService)
    : IRequestHandler<ListCountriesQuery, IReadOnlyList<LocationDto>>
{
    public Task<IReadOnlyList<LocationDto>> Handle(ListCountriesQuery request, CancellationToken cancellationToken)
    {
        return locationService.ListCountriesAsync(cancellationToken);
    }
}
