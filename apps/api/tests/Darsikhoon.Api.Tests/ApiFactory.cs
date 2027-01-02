using Darsikhoon.Application.Abstractions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace Darsikhoon.Api.Tests;

public sealed class ApiFactory : WebApplicationFactory<Program>
{
    public CapturingEmailSender Emails { get; } = new();

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        builder.ConfigureServices(services =>
        {
            services.RemoveAll<IEmailSender>();
            services.AddSingleton<IEmailSender>(Emails);
        });
    }
}

public sealed class CapturingEmailSender : IEmailSender
{
    private readonly List<CapturedEmail> _messages = [];

    public IReadOnlyList<CapturedEmail> Messages => _messages;

    public Task SendAsync(string to, string subject, string body, CancellationToken cancellationToken)
    {
        _messages.Add(new CapturedEmail(to, subject, body));
        return Task.CompletedTask;
    }
}

public sealed record CapturedEmail(string To, string Subject, string Body);
