using Microsoft.EntityFrameworkCore;
namespace PhamBaRin_1887_Bai6.Model
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext>
     options) : base(options)
        {
        }
        public DbSet<Product> Products { get; set; }
    }
}
