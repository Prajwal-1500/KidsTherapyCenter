using System.ComponentModel.DataAnnotations;

namespace TherapyApi.DTOs.Slot
{
    public class UpdateSlotDto
    {

        [Required]
        public DateOnly Date { get; set; }

        [Required]
        public TimeOnly StartTime { get; set; }

        [Required]
        public TimeOnly EndTime { get; set; }
    }
}
