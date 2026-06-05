using Microsoft.AspNetCore.Identity;

namespace WebsiteBanHang3.Models
{
    // Thêm ": IdentityUser" vào đây để kế thừa các thuộc tính chuẩn (Email, Password, ID, v.v.)
    public class ApplicationUser : IdentityUser
    {
        // FullName hiện tại đang bị cảnh báo CS8618 (không được để trống).
        // Hãy thêm dấu ? hoặc gán giá trị mặc định.
        public string? FullName { get; set; }

        public string? Address { get; set; }
        public string? Age { get; set; }
    }
}