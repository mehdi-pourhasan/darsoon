using Darsikhoon.Application.Locations;
using MediatR;

namespace Darsikhoon.Application.Locations.ListProvinces;

public sealed record ListProvincesQuery(string CountryCode) : IRequest<IReadOnlyList<LocationDto>>;
