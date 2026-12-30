using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace TodoApi.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Todos",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Completed = table.Column<bool>(type: "bit", nullable: false),
                    UserId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Todos", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Todos",
                columns: new[] { "Id", "Completed", "Title", "UserId" },
                values: new object[,]
                {
                    { 1, true, "Set up project repository", 1 },
                    { 2, false, "Write README for the API", 1 },
                    { 3, false, "Buy groceries", 1 },
                    { 4, true, "Call the electrician", 1 },
                    { 5, false, "Review pull request from Rahul", 1 },
                    { 6, false, "Prepare slides for Monday standup", 1 },
                    { 7, true, "Renew car insurance", 1 },
                    { 8, false, "Fix login page alignment", 1 },
                    { 9, false, "Book dentist appointment", 1 },
                    { 10, true, "Read chapter 4 of Clean Code", 1 },
                    { 11, false, "Pay electricity bill", 1 },
                    { 12, false, "Clean up unused npm packages", 1 },
                    { 13, true, "Plan weekend trip", 1 },
                    { 14, false, "Update resume", 1 },
                    { 15, false, "Backup laptop to external drive", 1 },
                    { 16, true, "Learn React hooks", 1 },
                    { 17, false, "Write unit tests for TodosController", 1 },
                    { 18, false, "Reply to client emails", 1 },
                    { 19, true, "Organize desk", 1 },
                    { 20, false, "Water the plants", 1 },
                    { 21, false, "Configure CORS for the frontend", 1 },
                    { 22, true, "Go for a 5km run", 1 },
                    { 23, false, "Order new headphones", 1 },
                    { 24, false, "Migrate database to SQL Server 2022", 1 },
                    { 25, true, "Watch EF Core migrations tutorial", 1 },
                    { 26, false, "Send invoice for December", 1 },
                    { 27, false, "Fix pagination bug on reports page", 1 },
                    { 28, true, "Call mom", 1 },
                    { 29, false, "Cancel unused subscriptions", 1 },
                    { 30, false, "Learn React", 1 },
                    { 31, true, "Deploy API to staging", 1 },
                    { 32, false, "Schedule team retrospective", 1 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Todos");
        }
    }
}
