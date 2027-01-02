using Darsikhoon.Application.Auth;

namespace Darsikhoon.Application.Abstractions;

public interface IAuthService
{
    Task<AuthResult> RegisterAsync(RegisterRequest request, CancellationToken cancellationToken);
    Task<AuthResult> LoginAsync(LoginRequest request, CancellationToken cancellationToken);
    Task LogoutAsync(CancellationToken cancellationToken);
    Task<CurrentUserDto?> GetCurrentUserAsync(CancellationToken cancellationToken);
    Task<OperationResult> ConfirmEmailAsync(Guid userId, string token, CancellationToken cancellationToken);
    Task<OperationResult> ResendConfirmationAsync(CancellationToken cancellationToken);
    Task RequestPasswordResetAsync(string email, CancellationToken cancellationToken);
    Task<OperationResult> ResetPasswordAsync(string email, string token, string newPassword, CancellationToken cancellationToken);
    Task<OperationResult> ChangePasswordAsync(string currentPassword, string newPassword, CancellationToken cancellationToken);
}
