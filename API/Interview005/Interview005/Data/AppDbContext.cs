using Interview005.Models;
using Microsoft.EntityFrameworkCore;

namespace Interview005.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<QueueState> QueueStates => Set<QueueState>();
    }
}
