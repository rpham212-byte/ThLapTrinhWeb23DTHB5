using System.ComponentModel.DataAnnotations;

namespace WebsiteBanHang3.Models
{
    public class Order
    {
        public int Id { get; set; }

        public string UserId { get; set; }

        [Required]
        public string CustomerName { get; set; }

        [Required]
        public string PhoneNumber { get; set; }

        [Required]
        public string ShippingAddress { get; set; }

        public decimal TotalPrice { get; set; }

        public DateTime OrderDate { get; set; }
            = DateTime.Now;
    }
}