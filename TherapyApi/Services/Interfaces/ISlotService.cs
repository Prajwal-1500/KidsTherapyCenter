using TherapyApi.DTOs.Slot;

namespace TherapyApi.Services.Interfaces
{
    public interface ISlotService
    {
        Task<SlotResponseDto> CreateSlotAsync(CreateSlotDto dto);
        Task<List<SlotResponseDto>> GetAllSlotsAsync();
        Task<List<SlotResponseDto>> GetSlotsByDoctorAsync(int doctorId, DateOnly date);
        Task<SlotResponseDto> GetSlotByIdAsync(int id);
        Task<SlotResponseDto> UpdateSlotAsync(int id, UpdateSlotDto dto);
        Task DeleteSlotAsync(int id);
    }
}
