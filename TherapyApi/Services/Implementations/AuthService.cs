using Microsoft.EntityFrameworkCore;
using TherapyApi.Data;
using TherapyApi.DTOs.Auth;
using TherapyApi.Helper;
using TherapyApi.Models;
using TherapyApi.Repositories.Interfaces;
using TherapyApi.Services.Interfaces;

namespace TherapyApi.Services.Implementations
{
    public class AuthService: IAuthService
    {

        private readonly IUserRepository _userRepository;
        private readonly IJwtHelper _jwtHelper;
        private readonly AppDbContext _context;

        public AuthService(IUserRepository userRepository, IJwtHelper jwtHelper, AppDbContext context)
        {
            _userRepository = userRepository;
            _jwtHelper = jwtHelper;
            _context = context;
        }

        public async Task<AuthResponseDto> RegisterAsync(RegisterDto dto)
        {
            var existingUser = await _userRepository.GetByEmailAsync(dto.Email);
            if (existingUser != null)
                throw new Exception("User already exists");

            var allowedRoles = new[] { "Guardian", "Patient" };

            if (!allowedRoles.Contains(dto.Role))
                throw new Exception("Invalid role selection");

            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(dto.Password);

            var user = new User
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                PasswordHash = hashedPassword,
                Role = dto.Role,
                PhoneNumber = dto.PhoneNumber
            };

            var createdUser = await _userRepository.AddUserAsync(user);

            if (createdUser.Role == "Patient")
            {
                var patient = new Patient
                {
                    UserId = createdUser.UserId,               
                    FirstName = createdUser.FirstName,
                    LastName = createdUser.LastName,
                    CreatedAt = DateTime.Now
                };

                await _context.Patients.AddAsync(patient);
                await _context.SaveChangesAsync();
            }

            return new AuthResponseDto
            {
                UserId = createdUser.UserId,
                Email = createdUser.Email,
                Role = createdUser.Role,
                FirstName = createdUser.FirstName,
                Token = "" 
            };
        }

        public async Task<AuthResponseDto?> LoginAsync(LoginDto dto)
        {
            var user = await _userRepository.GetByEmailAsync(dto.Email);

            if (user == null)
                return null;

            var isPasswordValid = BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash);

            if (!isPasswordValid)
                return null;

            var token = _jwtHelper.GenerateToken(user);

            return new AuthResponseDto
            {
                UserId = user.UserId,
                Email = user.Email,
                Role = user.Role,
                FirstName = user.FirstName,
                Token = token 
            };
        }
    }
}
