using Microsoft.AspNetCore.Mvc;
using TodoReactApp.Server.Models;

namespace TodoReactApp.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodoController : ControllerBase
{
    /// <summary>
    /// Todo データを保持します。実際のアプリではデータベースから取得しますが、今回はサンプルのためメモリ上のリストで簡略化しています。
    /// </summary>
    private static readonly List<TodoItem> Todos =
    [
        new TodoItem { Id = 1, Title = "ASP.NET Core APIを作る", IsCompleted = false },
        new TodoItem { Id = 2, Title = "Reactから一覧を表示する", IsCompleted = true }
    ];

    /// <summary>
    /// Todo 一覧を取得します。
    /// </summary>
    [HttpGet]
    public ActionResult<IEnumerable<TodoItem>> Get()
    {
        return Ok(Todos.OrderBy(x => x.Id));
    }

    /// <summary>
    /// 新しい Todo を追加します。
    /// </summary>
    [HttpPost]
    public ActionResult<TodoItem> Create(CreateTodoRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title))
        {
            return BadRequest("タイトルは必須です。");
        }

        var newTodo = new TodoItem
        {
            Id = Todos.Count == 0 ? 1 : Todos.Max(x => x.Id) + 1,
            Title = request.Title,
            IsCompleted = false
        };

        Todos.Add(newTodo);
        return Ok(newTodo);
    }

    /// <summary>
    /// 指定した Todo を完了状態にします。
    /// </summary>
    [HttpPut("{id}/complete")]
    public IActionResult Complete(int id)
    {
        var todo = Todos.FirstOrDefault(x => x.Id == id);

        if (todo is null)
        {
            return NotFound();
        }

        todo.IsCompleted = true;
        return NoContent();
    }
}

public class CreateTodoRequest
{
    public string Title { get; set; } = "";
}