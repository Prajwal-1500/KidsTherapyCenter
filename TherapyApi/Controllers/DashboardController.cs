
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using TherapyApi.Data;

namespace TherapyApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DashboardController(AppDbContext context)
        {
            _context = context;
        }

        // PATIENT DASHBOARD
        [Authorize(Roles = "Patient")]
        [HttpGet("patient")]
        public async Task<IActionResult> PatientDashboard()
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var patient = await _context.Patients
                .FirstOrDefaultAsync(p => p.UserId == userId);

            if (patient == null)
                return BadRequest("Patient not found");

            var appointments = await _context.Appointments
                .Where(a => a.PatientId == patient.PatientId)
                .ToListAsync();

            var result = new
            {
                totalAppointments = appointments.Count,

                completedAppointments =
                    appointments.Count(a =>
                        a.Status == "Completed"),

                pendingAppointments =
                    appointments.Count(a =>
                        a.Status == "Pending" ||
                        a.Status == "Confirmed"),

                cancelledAppointments =
                    appointments.Count(a =>
                        a.Status == "Cancelled"),

                recentAppointments = appointments
                    .OrderByDescending(a => a.AppointmentDate)
                    .Take(5)
                    .Select(a => new
                    {
                        a.AppointmentId,
                        a.Status,
                        a.AppointmentDate,
                        a.DoctorId
                    })
            };

            return Ok(result);
        }


        // DOCTOR DASHBOARD
        [Authorize(Roles = "Doctor")]
        [HttpGet("doctor")]
        public async Task<IActionResult> DoctorDashboard()
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var doctor = await _context.Doctors
                .FirstOrDefaultAsync(d => d.UserId == userId);

            if (doctor == null)
                return BadRequest("Doctor not found");

            var appointments = await _context.Appointments
                .Where(a => a.DoctorId == doctor.DoctorId)
                .ToListAsync();

            var result = new
            {
                totalAppointments = appointments.Count,

                completedAppointments =
                    appointments.Count(a =>
                        a.Status == "Completed"),

                pendingAppointments =
                    appointments.Count(a =>
                        a.Status == "Pending" ||
                        a.Status == "Confirmed"),

                totalPatients =
                    appointments
                        .Select(a => a.PatientId)
                        .Distinct()
                        .Count(),

               
                todayAppointments =
                appointments.Count(a =>
                    a.AppointmentDate == DateOnly.FromDateTime(DateTime.Today)),


                recentAppointments = appointments
                    .OrderByDescending(a => a.AppointmentDate)
                    .Take(5)
                    .Select(a => new
                    {
                        a.AppointmentId,
                        a.Status,
                        a.AppointmentDate,
                        a.PatientId
                    })
            };

            return Ok(result);
        }
    }
}

