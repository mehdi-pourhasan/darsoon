using System.Net;
using System.Net.Mail;
using Darsikhoon.Application.Abstractions;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace Darsikhoon.Infrastructure.Email;

public sealed class SmtpEmailSender(IOptions<SmtpOptions> options, ILogger<SmtpEmailSender> logger) : IEmailSender
{
    public async Task SendAsync(string to, string subject, string body, CancellationToken cancellationToken)
    {
        var smtp = options.Value;
        try
        {
            using var message = new MailMessage(smtp.From, to, subject, body);
            using var client = new SmtpClient(smtp.Host, smtp.Port)
            {
                EnableSsl = false,
                DeliveryMethod = SmtpDeliveryMethod.Network,
                Credentials = CredentialCache.DefaultNetworkCredentials
            };
            await client.SendMailAsync(message, cancellationToken);
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "Email send failed for {Recipient}. Skeleton continues without blocking auth.", to);
        }
    }
}
