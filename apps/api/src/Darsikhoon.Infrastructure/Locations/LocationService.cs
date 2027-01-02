using Darsikhoon.Application.Abstractions;
using Darsikhoon.Application.Locations;
using Darsikhoon.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Darsikhoon.Infrastructure.Locations;

public sealed class LocationService(AppDbContext db) : ILocationService
{
    public async Task<IReadOnlyList<LocationDto>> ListCountriesAsync(CancellationToken cancellationToken)
    {
        return await db.Countries
            .OrderBy(x => x.NameEn)
            .Select(x => new LocationDto(x.Code, x.NameEn, x.NameFa))
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<LocationDto>> ListProvincesAsync(string countryCode, CancellationToken cancellationToken)
    {
        var code = countryCode.Trim().ToUpperInvariant();
        return await db.Provinces
            .Where(x => x.CountryCode == code)
            .OrderBy(x => x.NameEn)
            .Select(x => new LocationDto(x.Code, x.NameEn, x.NameFa))
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<LocationDto>> ListCitiesAsync(
        string countryCode,
        string provinceCode,
        CancellationToken cancellationToken)
    {
        var country = countryCode.Trim().ToUpperInvariant();
        var province = provinceCode.Trim();
        return await db.Cities
            .Where(x => x.CountryCode == country && x.ProvinceCode == province)
            .OrderBy(x => x.NameEn)
            .Select(x => new LocationDto(x.Code, x.NameEn, x.NameFa))
            .ToListAsync(cancellationToken);
    }

    public Task<bool> ExistsAsync(
        string countryCode,
        string provinceCode,
        string cityCode,
        CancellationToken cancellationToken)
    {
        var country = countryCode.Trim().ToUpperInvariant();
        var province = provinceCode.Trim();
        var city = cityCode.Trim();
        return db.Cities.AnyAsync(
            x => x.CountryCode == country && x.ProvinceCode == province && x.Code == city,
            cancellationToken);
    }
}
