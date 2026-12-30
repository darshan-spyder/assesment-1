using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoApi.Data;
using TodoApi.Models;

namespace TodoApi.Controllers;

[ApiController]
[Route("todos")]
public class TodosController : ControllerBase
{
    private readonly AppDbContext _db;

    public TodosController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<Todo>>> GetAll()
    {
        // newest first, so a freshly added todo shows up on page 1
        return await _db.Todos
            .AsNoTracking()
            .OrderByDescending(t => t.Id)
            .ToListAsync();
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Todo>> GetById(int id)
    {
        var todo = await _db.Todos.FindAsync(id);
        if (todo == null)
            return NotFound();

        return todo;
    }

    [HttpPost]
    public async Task<ActionResult<Todo>> Create(Todo todo)
    {
        todo.Id = 0; // id comes from the database identity column
        todo.Title = todo.Title.Trim();

        _db.Todos.Add(todo);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = todo.Id }, todo);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<Todo>> Update(int id, Todo input)
    {
        if (id != input.Id)
            return BadRequest("Id in the url does not match the id in the body");

        var todo = await _db.Todos.FindAsync(id);
        if (todo == null)
            return NotFound();

        todo.Title = input.Title.Trim();
        todo.Completed = input.Completed;
        todo.UserId = input.UserId;

        await _db.SaveChangesAsync();
        return todo;
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var todo = await _db.Todos.FindAsync(id);
        if (todo == null)
            return NotFound();

        _db.Todos.Remove(todo);
        await _db.SaveChangesAsync();

        return NoContent();
    }
}
