using System.ComponentModel.DataAnnotations;

namespace TodoApi.Models;

public class Todo
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Title is required")]
    [MaxLength(200, ErrorMessage = "Title can't be longer than 200 characters")]
    public string Title { get; set; } = string.Empty;

    public bool Completed { get; set; }

    public int UserId { get; set; }
}
