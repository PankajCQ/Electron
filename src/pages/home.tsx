import { FormEvent, useEffect, useState } from 'react'

type Todo = {
  id: number
  text: string
  completed: boolean
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const loadTodos = async () => {
      const data = await window.todoAPI.list()
      if (active) {
        setTodos(data)
        setLoading(false)
      }
    }

    loadTodos().catch((error) => {
      console.error('Failed to load todos', error)
      if (active) {
        setLoading(false)
      }
    })

    return () => {
      active = false
    }
  }, [])

  const addTodo = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = input.trim()
    if (!text) return

    const newTodo = await window.todoAPI.create(text)
    setTodos((prevTodos) => [newTodo, ...prevTodos])
    setInput('')
  }

  const toggleTodo = async (id: number, completed: boolean) => {
    const updatedTodo = await window.todoAPI.toggle(id, completed)
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? updatedTodo : todo)),
    )
  }

  const deleteTodo = async (id: number) => {
    await window.todoAPI.remove(id)
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }

  return (
    <div style={{ maxWidth: 460, margin: '0 auto' }}>
      <h1>Todo List</h1>

      <form onSubmit={addTodo} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Add a task"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Add</button>
      </form>

      {loading ? <p>Loading...</p> : null}

      <ul style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              marginBottom: 8,
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id, !todo.completed)}
              />
              <span
                style={{
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#777' : 'inherit',
                }}
              >
                {todo.text}
              </span>
            </label>
            <button type="button" onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
