using Microsoft.EntityFrameworkCore;
using TodoApi.Models;

namespace TodoApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Todo> Todos => Set<Todo>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Todo>(entity =>
        {
            entity.ToTable("Todos");
            entity.Property(t => t.Title).HasMaxLength(200).IsRequired();
        });

        // some starter data so the list and pagination have something to show
        string[] titles =
        {
            "Set up project repository",
            "Write README for the API",
            "Buy groceries",
            "Call the electrician",
            "Review pull request from Rahul",
            "Prepare slides for Monday standup",
            "Renew car insurance",
            "Fix login page alignment",
            "Book dentist appointment",
            "Read chapter 4 of Clean Code",
            "Pay electricity bill",
            "Clean up unused npm packages",
            "Plan weekend trip",
            "Update resume",
            "Backup laptop to external drive",
            "Learn React hooks",
            "Write unit tests for TodosController",
            "Reply to client emails",
            "Organize desk",
            "Water the plants",
            "Configure CORS for the frontend",
            "Go for a 5km run",
            "Order new headphones",
            "Migrate database to SQL Server 2022",
            "Watch EF Core migrations tutorial",
            "Send invoice for December",
            "Fix pagination bug on reports page",
            "Call mom",
            "Cancel unused subscriptions",
            "Learn React",
            "Deploy API to staging",
            "Schedule team retrospective",
        };

        var seed = titles.Select((title, i) => new Todo
        {
            Id = i + 1,
            Title = title,
            Completed = i % 3 == 0,
            UserId = 1
        });

        modelBuilder.Entity<Todo>().HasData(seed);
    }
}
