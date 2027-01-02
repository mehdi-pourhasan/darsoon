using Darsikhoon.Persistence.Identity;
using Darsikhoon.Persistence.Learners;
using Darsikhoon.Persistence.Locations;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Darsikhoon.Persistence;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options)
    : IdentityDbContext<ApplicationUser, IdentityRole<Guid>, Guid>(options)
{
    public DbSet<Learner> Learners => Set<Learner>();

    public DbSet<Country> Countries => Set<Country>();

    public DbSet<Province> Provinces => Set<Province>();

    public DbSet<City> Cities => Set<City>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
        builder.Entity<ApplicationUser>(entity =>
        {
            entity.Property(x => x.DisplayName).HasMaxLength(80).IsRequired();
            entity.Property(x => x.FirstName).HasMaxLength(40).IsRequired();
            entity.Property(x => x.LastName).HasMaxLength(40).IsRequired();
            entity.Property(x => x.Phone).HasMaxLength(20).IsRequired();
            entity.Property(x => x.CountryCode).HasMaxLength(2).IsRequired();
            entity.Property(x => x.ProvinceCode).HasMaxLength(40).IsRequired();
            entity.Property(x => x.CityCode).HasMaxLength(40).IsRequired();
            entity.Property(x => x.AddressLine).HasMaxLength(200).IsRequired();
            entity.Property(x => x.HowHeard).HasMaxLength(40).IsRequired();
            entity.Property(x => x.ReferralCode).HasMaxLength(40);
            entity.Property(x => x.ProfilePhotoStoredName).HasMaxLength(80);
            entity.Property(x => x.ProfilePhotoContentType).HasMaxLength(80);
        });

        builder.Entity<Learner>(entity =>
        {
            entity.HasKey(x => x.Id);
            entity.Property(x => x.FirstName).HasMaxLength(40).IsRequired();
            entity.Property(x => x.LastName).HasMaxLength(40).IsRequired();
            entity.Property(x => x.Phone).HasMaxLength(20).IsRequired();
            entity.HasIndex(x => x.AccountUserId);
        });

        builder.Entity<Country>(entity =>
        {
            entity.HasKey(x => x.Code);
            entity.Property(x => x.Code).HasMaxLength(2);
            entity.Property(x => x.NameEn).HasMaxLength(80).IsRequired();
            entity.Property(x => x.NameFa).HasMaxLength(80).IsRequired();
        });

        builder.Entity<Province>(entity =>
        {
            entity.HasKey(x => new { x.CountryCode, x.Code });
            entity.Property(x => x.CountryCode).HasMaxLength(2);
            entity.Property(x => x.Code).HasMaxLength(40);
            entity.Property(x => x.NameEn).HasMaxLength(80).IsRequired();
            entity.Property(x => x.NameFa).HasMaxLength(80).IsRequired();
        });

        builder.Entity<City>(entity =>
        {
            entity.HasKey(x => new { x.CountryCode, x.ProvinceCode, x.Code });
            entity.Property(x => x.CountryCode).HasMaxLength(2);
            entity.Property(x => x.ProvinceCode).HasMaxLength(40);
            entity.Property(x => x.Code).HasMaxLength(40);
            entity.Property(x => x.NameEn).HasMaxLength(80).IsRequired();
            entity.Property(x => x.NameFa).HasMaxLength(80).IsRequired();
        });
    }
}
