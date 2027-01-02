using Darsikhoon.Application.Locations;
using MediatR;

namespace Darsikhoon.Application.Locations.ListCities;

public sealed record ListCitiesQuery(string CountryCode, string ProvinceCode) : IRequest<IReadOnlyList<LocationDto>>;
