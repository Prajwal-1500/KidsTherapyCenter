using TherapyApi.DTOs.Auth;

namespace TherapyApi.Services.Interfaces
{
    public interface IAuthService
    {

        Task<AuthResponseDto> RegisterAsync(RegisterDto request);
        Task<AuthResponseDto?> LoginAsync(LoginDto request);
    }
}
