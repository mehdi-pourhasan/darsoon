using Darsikhoon.Application.Locations;

namespace Darsikhoon.Application.Abstractions;

public interface ILocationService
{
    Task<IReadOnlyList<LocationDto>> ListCountriesAsync(CancellationToken cancellationToken);
    Task<IReadOnlyList<LocationDto>> ListProvincesAsync(string countryCode, CancellationToken cancellationToken);
    Task<IReadOnlyList<LocationDto>> ListCitiesAsync(string countryCode, string provinceCode, CancellationToken cancellationToken);
    Task<bool> ExistsAsync(string countryCode, string provinceCode, string cityCode, CancellationToken cancellationToken);
}
