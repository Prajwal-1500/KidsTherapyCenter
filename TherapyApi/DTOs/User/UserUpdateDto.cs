namespace TherapyApi.DTOs.User
{
    public class UserUpdateDto
    {
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? PhoneNo { get; set; }
        public bool? IsActive { get; set; }
    }
}
