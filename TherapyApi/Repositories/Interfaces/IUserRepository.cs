using TherapyApi.Models;

namespace TherapyApi.Repositories.Interfaces
{
    public interface IUserRepository
    {
        Task<User> AddUserAsync(User user);
        Task<User?> GetByEmailAsync(string email);
        Task<User?> GetByIdAsync(int id);
        Task<List<User>> GetAllAsync();

        Task<User> UpdateUserAsync(User user);

        Task<bool> DeleteAsync(User user);
    }
}
