using TherapyApi.DTOs.Payment;
using TherapyApi.Models;

namespace TherapyApi.Services.Interfaces
{
    public interface IPaymentService
    {
        Task<object> CreateOrderAsync(CreateOrderDto dto, int patientId);

        Task<bool> ConfirmPaymentAsync(string paymentIntentId);
        Task<List<Payment>> GetByPatientIdAsync(int patientId);
    }
}
