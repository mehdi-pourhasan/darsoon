using System.Net;
using System.Net.Http.Json;
using System.Text.Json;

namespace Darsikhoon.Api.Tests;

public sealed class AuthProfileTests : IClassFixture<ApiFactory>
{
    private readonly ApiFactory _factory;
    private readonly HttpClient _client;

    public AuthProfileTests(ApiFactory factory)
    {
        _factory = factory;
        _client = factory.CreateClient(new() { HandleCookies = true });
    }

    [Fact]
    public async Task Register_leaves_email_unconfirmed_and_blocks_learners()
    {
        var email = UniqueEmail();
        var register = await _client.PostAsJsonAsync("/api/auth/register", RegisterBody(email));
        Assert.Equal(HttpStatusCode.OK, register.StatusCode);

        var me = await _client.GetFromJsonAsync<JsonElement>("/api/auth/me");
        Assert.False(me.GetProperty("emailConfirmed").GetBoolean());

        var learners = await _client.GetAsync("/api/account/learners");
        Assert.Equal(HttpStatusCode.Forbidden, learners.StatusCode);
    }

    [Fact]
    public async Task Confirm_email_opens_learner_crud()
    {
        var email = UniqueEmail();
        var register = await _client.PostAsJsonAsync("/api/auth/register", RegisterBody(email));
        var user = await register.Content.ReadFromJsonAsync<JsonElement>();
        var userId = user.GetProperty("id").GetGuid();

        var message = _factory.Emails.Messages.Last(item => item.To == email && item.Subject.Contains("Confirm"));
        var token = ReadQueryValue(message.Body, "token");
        var confirm = await _client.PostAsJsonAsync("/api/auth/confirm-email", new { userId, token });
        Assert.Equal(HttpStatusCode.NoContent, confirm.StatusCode);

        var create = await _client.PostAsJsonAsync(
            "/api/account/learners",
            new { firstName = "Nika", lastName = "Ahmadi", birthDate = "2014-05-01", phone = "09120000000" });
        Assert.Equal(HttpStatusCode.OK, create.StatusCode);
        var learner = await create.Content.ReadFromJsonAsync<JsonElement>();
        var learnerId = learner.GetProperty("id").GetGuid();

        var list = await _client.GetFromJsonAsync<JsonElement>("/api/account/learners");
        Assert.Equal(1, list.GetArrayLength());

        var update = await _client.PutAsJsonAsync(
            $"/api/account/learners/{learnerId}",
            new { firstName = "Nika", lastName = "Karimi", birthDate = "2014-05-01", phone = "09120000001" });
        Assert.Equal(HttpStatusCode.OK, update.StatusCode);

        var delete = await _client.DeleteAsync($"/api/account/learners/{learnerId}");
        Assert.Equal(HttpStatusCode.NoContent, delete.StatusCode);
    }

    [Fact]
    public async Task Password_reset_email_sets_a_new_password()
    {
        var email = UniqueEmail();
        await _client.PostAsJsonAsync("/api/auth/register", RegisterBody(email));
        await _client.PostAsync("/api/auth/logout", null);

        var request = await _client.PostAsJsonAsync("/api/auth/request-password-reset", new { email });
        Assert.Equal(HttpStatusCode.NoContent, request.StatusCode);

        var message = _factory.Emails.Messages.Last(item => item.To == email && item.Subject.Contains("password"));
        var token = ReadQueryValue(message.Body, "token");
        var reset = await _client.PostAsJsonAsync(
            "/api/auth/reset-password",
            new { email, token, newPassword = "Password2" });
        Assert.Equal(HttpStatusCode.NoContent, reset.StatusCode);

        var login = await _client.PostAsJsonAsync("/api/auth/login", new { email, password = "Password2" });
        Assert.Equal(HttpStatusCode.OK, login.StatusCode);
    }

    [Fact]
    public async Task Locations_include_iran()
    {
        var countries = await _client.GetFromJsonAsync<JsonElement>("/api/locations/countries");
        Assert.Contains(countries.EnumerateArray(), item => item.GetProperty("code").GetString() == "IR");

        var provinces = await _client.GetFromJsonAsync<JsonElement>("/api/locations/countries/IR/provinces");
        Assert.True(provinces.GetArrayLength() > 0);

        var cities = await _client.GetFromJsonAsync<JsonElement>("/api/locations/countries/IR/provinces/tehran/cities");
        Assert.Contains(cities.EnumerateArray(), item => item.GetProperty("code").GetString() == "tehran");
    }

    private static object RegisterBody(string email) =>
        new
        {
            email,
            password = "Password1",
            firstName = "Sara",
            lastName = "Karimi",
            phone = "09121111111",
            birthDate = "1994-03-12",
            countryCode = "IR",
            provinceCode = "tehran",
            cityCode = "tehran",
            addressLine = "Valiasr",
            howHeard = "Search",
            referralCode = ""
        };

    private static string UniqueEmail() => $"payer-{Guid.NewGuid():N}@example.com";

    private static string ReadQueryValue(string body, string key)
    {
        var marker = $"{key}=";
        var start = body.IndexOf(marker, StringComparison.Ordinal);
        Assert.True(start >= 0);
        var value = body[(start + marker.Length)..];
        var end = value.IndexOfAny([' ', '\n', '\r']);
        var raw = end >= 0 ? value[..end] : value;
        return Uri.UnescapeDataString(raw);
    }
}
