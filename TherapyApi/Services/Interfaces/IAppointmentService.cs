using TherapyApi.DTOs.Appointment;

namespace TherapyApi.Services.Interfaces
{
    public interface IAppointmentService
    {

        Task<AppointmentResponseDto> CreateAsync(AppointmentCreateDto dto, int patientId);
        Task<List<AppointmentResponseDto>> GetAllAsync();
        Task<List<AppointmentResponseDto>> GetByPatientIdAsync(int patientId);
        Task<AppointmentResponseDto> GetByIdAsync(int id);
        Task<AppointmentResponseDto> UpdateAsync(int id, AppointmentUpdateDto dto);
        Task DeleteAsync(int id);

        Task CompleteAsync(int id);
        Task CancelAsync(int id);
        Task<List<AppointmentResponseDto>> GetByDoctorIdAsync(int doctorId);
    }
}
