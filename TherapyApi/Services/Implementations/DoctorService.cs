using TherapyApi.DTOs.Doctor;
using TherapyApi.Models;
using TherapyApi.Repositories.Interfaces;
using TherapyApi.Services.Interfaces;

namespace TherapyApi.Services.Implementations
{
    public class DoctorService: IDoctorService
    {

        private readonly IDoctorRepository _doctorRepository;
        private readonly IUserRepository _userRepository;

        public DoctorService(IDoctorRepository doctorRepository, IUserRepository userRepository)
        {
            _doctorRepository = doctorRepository;
            _userRepository = userRepository;
        }

        public async Task<DoctorResponseDto> CreateDoctorAsync(CreateDoctorDto dto)
        {
            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(dto.Password);

            var user = new User
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                PasswordHash = hashedPassword,
                Role = "Doctor",
                PhoneNumber = dto.PhoneNumber
            };

            var createdUser = await _userRepository.AddUserAsync(user);

            var doctor = new Doctor
            {
                UserId = createdUser.UserId,
                Specialization = dto.Specialization,
                Bio = dto.Bio,
                AvailableDays = dto.AvailableDays,
                StartTime = dto.StartTime,
                EndTime = dto.EndTime
            };

            var createdDoctor = await _doctorRepository.AddAsync(doctor);

            return MapDoctorResponse(createdDoctor, createdUser);
        }

        public async Task<List<DoctorResponseDto>> GetAllDoctorsAsync()
        {
            var doctors = await _doctorRepository.GetAllAsync();
            return doctors.Select(d => MapDoctorResponse(d, d.User)).ToList();
        }

        public async Task<DoctorResponseDto> GetDoctorByIdAsync(int id)
        {
            var doctor = await _doctorRepository.GetByIdAsync(id);

            if (doctor == null)
                throw new Exception("Doctor not found");

            return MapDoctorResponse(doctor, doctor.User);
        }

        public async Task<DoctorResponseDto> UpdateDoctorAsync(int id, UpdateDoctorDto dto)
        {
            var doctor = await _doctorRepository.GetByIdAsync(id);

            if (doctor == null)
                throw new Exception("Doctor not found");

            var user = doctor.User;

            user.FirstName = dto.FirstName;
            user.LastName = dto.LastName;
            user.PhoneNumber = dto.PhoneNumber;

            doctor.Specialization = dto.Specialization;
            doctor.Bio = dto.Bio;
            doctor.AvailableDays = dto.AvailableDays;
            doctor.StartTime = dto.StartTime;
            doctor.EndTime = dto.EndTime;

            await _doctorRepository.UpdateAsync(doctor);

            return MapDoctorResponse(doctor, user);
        }

        public async Task DeleteDoctorAsync(int id)
        {
            var doctor = await _doctorRepository.GetByIdAsync(id);

            if (doctor == null)
                throw new Exception("Doctor not found");

            await _doctorRepository.DeleteAsync(doctor);
        }

        private static DoctorResponseDto MapDoctorResponse(Doctor doctor, User user)
        {
            return new DoctorResponseDto
            {
                DoctorId = doctor.DoctorId,
                FullName = $"{user.FirstName} {user.LastName}",
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                Specialization = doctor.Specialization,
                Bio = doctor.Bio,
                AvailableDays = doctor.AvailableDays,
                StartTime = doctor.StartTime ?? default,
                EndTime = doctor.EndTime ?? default
            };
        }
    }
}
