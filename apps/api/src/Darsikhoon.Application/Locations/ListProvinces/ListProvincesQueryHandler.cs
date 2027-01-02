using Darsikhoon.Application.Abstractions;
using MediatR;

namespace Darsikhoon.Application.Locations.ListProvinces;

public sealed class ListProvincesQueryHandler(ILocationService locationService)
    : IRequestHandler<ListProvincesQuery, IReadOnlyList<LocationDto>>
{
    public Task<IReadOnlyList<LocationDto>> Handle(ListProvincesQuery request, CancellationToken cancellationToken)
    {
        return locationService.ListProvincesAsync(request.CountryCode, cancellationToken);
    }
}
