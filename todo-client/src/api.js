const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5132'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!res.ok) {
    throw new Error(`Request to ${path} failed with status ${res.status}`)
  }

  // DELETE returns 204 No Content
  if (res.status === 204) return null

  return res.json()
}

export function getTodos() {
  return request('/todos')
}

export function createTodo(todo) {
  return request('/todos', {
    method: 'POST',
    body: JSON.stringify(todo),
  })
}

export function updateTodo(todo) {
  return request(`/todos/${todo.id}`, {
    method: 'PUT',
    body: JSON.stringify(todo),
  })
}

export function deleteTodo(id) {
  return request(`/todos/${id}`, { method: 'DELETE' })
}
