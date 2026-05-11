using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TherapyApi.Data;

namespace TherapyApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PatientController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PatientController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize(Roles = "Admin,Receptionist")]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var patients = await _context.Patients
                .Include(p => p.User)
                .Select(p => new
                {
                    p.PatientId,
                    p.UserId,
                    p.FirstName,
                    p.LastName,
                    Email = p.User!.Email,
                    p.Gender,
                    p.DateOfBirth
                })
                .ToListAsync();

            return Ok(patients);
        }
    }
}