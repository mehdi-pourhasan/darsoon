namespace Darsikhoon.Domain;

public static class AppRoles
{
    public const string Payer = "Payer";
    public const string Tutor = "Tutor";
    public const string Admin = "Admin";

    public static readonly string[] All = [Payer, Tutor, Admin];
}
