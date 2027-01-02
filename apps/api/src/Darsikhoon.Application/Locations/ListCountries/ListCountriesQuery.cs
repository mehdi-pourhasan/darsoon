using Darsikhoon.Application.Locations;
using MediatR;

namespace Darsikhoon.Application.Locations.ListCountries;

public sealed record ListCountriesQuery : IRequest<IReadOnlyList<LocationDto>>;
