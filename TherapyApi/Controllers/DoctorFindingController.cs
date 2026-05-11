
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using TherapyApi.Data;
using TherapyApi.DTOs.DoctorFinding;
using TherapyApi.Services.Interfaces;

namespace TherapyApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DoctorFindingController : ControllerBase
    {
        private readonly IDoctorFindingService _service;
        private readonly AppDbContext _context;

        public DoctorFindingController(
            IDoctorFindingService service,
            AppDbContext context)
        {
            _service = service;
            _context = context;
        }

        [Authorize(Roles = "Doctor")]
        [HttpPost("create_finding")]
        public async Task<IActionResult> Create(
            [FromBody] CreateDoctorFindingDto dto)
        {
            var result = await _service.CreateAsync(dto);
            return Ok(result);
        }

        [Authorize(Roles = "Admin,Doctor")]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _service.GetAllAsync();
            return Ok(result);
        }

        [Authorize(Roles = "Admin,Doctor,Patient,Guardian")]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _service.GetByIdAsync(id);
            return Ok(result);
        }

        [Authorize(Roles = "Admin,Doctor")]
        [HttpGet("appointment/{appointmentId}")]
        public async Task<IActionResult> GetByAppointment(
            int appointmentId)
        {
            var result = await _service
                .GetByAppointmentAsync(appointmentId);

            return Ok(result);
        }

        [Authorize(Roles = "Doctor")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(
            int id,
            [FromBody] UpdateDoctorFindingDto dto)
        {
            var result = await _service.UpdateAsync(id, dto);
            return Ok(result);
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteAsync(id);

            return Ok(new
            {
                message = "Finding deleted successfully"
            });
        }

        [Authorize(Roles = "Patient,Guardian")]
        [HttpGet("my-report")]
        public async Task<IActionResult> GetMyReports()
        {
            var userIdClaim =
                User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrEmpty(userIdClaim))
                return Unauthorized("Invalid token");

            int userId = int.Parse(userIdClaim);

            var patient = await _context.Patients
                .FirstOrDefaultAsync(p => p.UserId == userId);

            if (patient == null)
                return BadRequest("Patient not found");

            var result = await _service
                .GetByPatientIdAsync(patient.PatientId);

            return Ok(result);
        }
    }
}

