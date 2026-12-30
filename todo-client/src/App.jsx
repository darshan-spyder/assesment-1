import { useEffect, useState } from 'react'
import { createTodo, deleteTodo, getTodos, updateTodo } from './api'
import useDebounce from './hooks/useDebounce'
import TodoForm from './components/TodoForm'
import TodoTable from './components/TodoTable'
import Pagination from './components/Pagination'

const PAGE_SIZE = 10
const USER_ID = 1
const emptyForm = { title: '', completed: false }

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)

  const debouncedSearch = useDebounce(search, 500)

  useEffect(() => {
    async function fetchTodos() {
      setLoading(true)
      setLoadError('')
      try {
        const data = await getTodos()
        setTodos(data)
      } catch (err) {
        console.error(err)
        setLoadError('Could not load todos. Please check that the API is running and try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchTodos()
  }, [reloadKey])

  // go back to the first page whenever the search actually changes
  useEffect(() => {
    setPage(1)
  }, [debouncedSearch])

  const searchTerm = debouncedSearch.trim().toLowerCase()
  const filteredTodos = searchTerm
    ? todos.filter((todo) => todo.title.toLowerCase().includes(searchTerm))
    : todos

  const totalPages = Math.max(1, Math.ceil(filteredTodos.length / PAGE_SIZE))
  // after a delete the last page can disappear, so never go past totalPages
  const currentPage = Math.min(page, totalPages)
  const visibleTodos = filteredTodos.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
  const completedCount = todos.filter((todo) => todo.completed).length

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  async function handleCreate(values) {
    const tempId = `temp-${Date.now()}`
    const newTodo = { ...values, userId: USER_ID }

    // show it right away with a temporary id, then swap in the saved record
    setTodos((prev) => [{ ...newTodo, id: tempId }, ...prev])
    setPage(1)
    resetForm()

    try {
      const saved = await createTodo(newTodo)
      setTodos((prev) => prev.map((todo) => (todo.id === tempId ? saved : todo)))
    } catch (err) {
      console.error(err)
      setTodos((prev) => prev.filter((todo) => todo.id !== tempId))
      setActionError(`Could not create "${values.title}". Please try again.`)
    }
  }

  async function handleUpdate(values) {
    const current = todos.find((todo) => todo.id === editingId)
    if (!current) return

    setSaving(true)
    try {
      const updated = await updateTodo({ ...current, ...values })
      setTodos((prev) => prev.map((todo) => (todo.id === updated.id ? updated : todo)))
      resetForm()
    } catch (err) {
      console.error(err)
      setActionError('Could not update the todo. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  function handleSubmit(values) {
    setActionError('')
    if (editingId !== null) {
      handleUpdate(values)
    } else {
      handleCreate(values)
    }
  }

  function handleEdit(todo) {
    setActionError('')
    setEditingId(todo.id)
    setForm({ title: todo.title, completed: todo.completed })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleDelete(todo) {
    if (!window.confirm('Are you sure you want to delete this todo?')) return

    setActionError('')
    try {
      await deleteTodo(todo.id)
      setTodos((prev) => prev.filter((t) => t.id !== todo.id))
      if (todo.id === editingId) resetForm()
    } catch (err) {
      console.error(err)
      setActionError('Could not delete the todo. Please try again.')
    }
  }

  function renderList() {
    if (loading) {
      return (
        <div className="status">
          <span className="spinner" /> Loading todos...
        </div>
      )
    }

    if (loadError) {
      return (
        <div className="status error">
          <p>{loadError}</p>
          <button className="btn" onClick={() => setReloadKey((k) => k + 1)}>
            Retry
          </button>
        </div>
      )
    }

    return (
      <>
        <TodoTable
          todos={visibleTodos}
          editingId={editingId}
          onEdit={handleEdit}
          onDelete={handleDelete}
          searchTerm={debouncedSearch.trim()}
        />
        {filteredTodos.length > 0 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
        )}
      </>
    )
  }

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Todo Manager</h1>
          <p className="subtitle">React + .NET Core + SQL Server</p>
        </div>

        {!loading && !loadError && (
          <div className="stats">
            <div className="stat">
              <strong>{todos.length}</strong> Total
            </div>
            <div className="stat stat-done">
              <strong>{completedCount}</strong> Completed
            </div>
            <div className="stat stat-pending">
              <strong>{todos.length - completedCount}</strong> Pending
            </div>
          </div>
        )}
      </header>

      {actionError && (
        <div className="alert" role="alert">
          <span>{actionError}</span>
          <button className="alert-close" onClick={() => setActionError('')} aria-label="Dismiss">
            &times;
          </button>
        </div>
      )}

      <TodoForm
        key={editingId ?? 'new'}
        values={form}
        onChange={setForm}
        onSubmit={handleSubmit}
        onCancel={resetForm}
        isEditing={editingId !== null}
        saving={saving}
      />

      <section className="card">
        <div className="list-header">
          <h2>Todos {!loading && !loadError && <small>({filteredTodos.length})</small>}</h2>
          <div className="search">
            <input
              type="search"
              placeholder="Search by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search todos by title"
            />
            {search !== debouncedSearch && <span className="searching">Searching...</span>}
          </div>
        </div>

        {renderList()}
      </section>
    </div>
  )
}

export default App
