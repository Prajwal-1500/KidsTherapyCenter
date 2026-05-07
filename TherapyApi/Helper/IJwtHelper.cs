using TherapyApi.Models;

namespace TherapyApi.Helper
{
    public interface IJwtHelper
    {
        string GenerateToken(User user);
    }
}
