function TodoTable({ todos, editingId, onEdit, onDelete, searchTerm }) {
  if (todos.length === 0) {
    return (
      <p className="empty">
        {searchTerm ? `No todos match "${searchTerm}"` : 'No todos yet. Add one above.'}
      </p>
    )
  }

  return (
    <div className="table-wrap">
      <table className="todo-table">
        <thead>
          <tr>
            <th className="col-id">ID</th>
            <th>Title</th>
            <th className="col-status">Completed Status</th>
            <th className="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => {
            // rows with a temp id are still waiting for the POST to finish
            const isPending = String(todo.id).startsWith('temp-')

            return (
              <tr
                key={todo.id}
                className={todo.id === editingId ? 'editing' : isPending ? 'pending' : ''}
              >
                <td className="id">{isPending ? '...' : todo.id}</td>
                <td className={todo.completed ? 'done' : ''}>{todo.title}</td>
                <td>
                  <span className={`badge ${todo.completed ? 'badge-done' : 'badge-pending'}`}>
                    {todo.completed ? 'Completed' : 'Pending'}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button
                      className="btn btn-small"
                      onClick={() => onEdit(todo)}
                      disabled={isPending}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-small btn-danger"
                      onClick={() => onDelete(todo)}
                      disabled={isPending}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default TodoTable
