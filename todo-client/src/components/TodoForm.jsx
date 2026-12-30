import { useState } from 'react'

const MAX_TITLE_LENGTH = 200

function TodoForm({ values, onChange, onSubmit, onCancel, isEditing, saving }) {
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    const title = values.title.trim()
    if (!title) {
      setError('Title is required')
      return
    }
    if (title.length > MAX_TITLE_LENGTH) {
      setError(`Title can't be longer than ${MAX_TITLE_LENGTH} characters`)
      return
    }

    setError('')
    onSubmit({ ...values, title })
  }

  function handleTitleChange(e) {
    onChange({ ...values, title: e.target.value })
    if (error) setError('')
  }

  let submitText = isEditing ? 'Update Todo' : 'Add Todo'
  if (saving) submitText = 'Saving...'

  return (
    <form className={`card ${isEditing ? 'card-editing' : ''}`} onSubmit={handleSubmit} noValidate>
      <h2>{isEditing ? 'Edit Todo' : 'Add New Todo'}</h2>

      <label htmlFor="title" className="label">
        Title <span className="required">*</span>
      </label>

      <div className="form-row">
        <input
          id="title"
          type="text"
          placeholder="What needs to be done?"
          value={values.title}
          onChange={handleTitleChange}
          aria-invalid={!!error}
          aria-describedby={error ? 'title-error' : undefined}
          className={error ? 'invalid' : ''}
        />

        <label className="checkbox">
          <input
            type="checkbox"
            checked={values.completed}
            onChange={(e) => onChange({ ...values, completed: e.target.checked })}
          />
          Completed
        </label>

        <button type="submit" className="btn btn-primary" disabled={saving}>
          {submitText}
        </button>
        {isEditing && (
          <button type="button" className="btn" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        )}
      </div>

      {error && (
        <p id="title-error" className="field-error">
          {error}
        </p>
      )}
    </form>
  )
}

export default TodoForm
