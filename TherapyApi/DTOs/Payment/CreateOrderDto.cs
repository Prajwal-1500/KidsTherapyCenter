namespace TherapyApi.DTOs.Payment
{
    public class CreateOrderDto
    {

        public int AppointmentId { get; set; }
        public decimal Amount { get; set; }
    }
}
