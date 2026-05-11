using TherapyApi.Models;
using TherapyApi.Repositories.Interfaces;

namespace TherapyApi.Data
{
    public class DbSeeder
    {

        public static async Task SeedAdminAsync(IServiceProvider services)
        {
            var userRepo = services.GetRequiredService<IUserRepository>();

            var existingAdmin = await userRepo.GetByEmailAsync("prajwal@gmail.com");

            if (existingAdmin == null)
            {
                var admin = new User
                {
                    FirstName = "Prajwal",
                    LastName = "P",
                    Email = "prajwal@gmail.com",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("Prajwal@555"),
                    Role = "Admin",
                    PhoneNumber = "9000000001"
                };

                await userRepo.AddUserAsync(admin);
            }

        }
    }
}
