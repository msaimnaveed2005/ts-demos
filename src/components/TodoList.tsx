import React, { useState, useRef } from 'react'

interface Todo {
	id: number
	text: string
	done: boolean
}

const TodoList: React.FC = () => {
	const [todos, setTodos] = useState<Todo[]>([])
	const [text, setText] = useState('')
	const nextId = useRef(1)

	const addTodo = () => {
		const t = text.trim()
		if (!t) return
		const newTodo: Todo = { id: nextId.current++, text: t, done: false }
		setTodos(prev => [newTodo, ...prev])
		setText('')
	}

	const toggleTodo = (id: number) => {
		setTodos(prev => prev.map(td => (td.id === id ? { ...td, done: !td.done } : td)))
	}

	const removeTodo = (id: number) => {
		setTodos(prev => prev.filter(td => td.id !== id))
	}

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') addTodo()
	}

	return (
		<div>
			<h2>Todo List</h2>

			<div>
				<input
					type="text"
					placeholder="Add a todo"
					value={text}
					onChange={e => setText(e.target.value)}
					onKeyDown={handleKeyDown}
				/>
				<button onClick={addTodo} style={{ marginLeft: 8 }}>
					Add
				</button>
			</div>

			<ul style={{ listStyle: 'none', padding: 0, marginTop: 12 }}>
				{todos.map(todo => (
					<li key={todo.id} style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
						<input type="checkbox" checked={todo.done} onChange={() => toggleTodo(todo.id)} />
						<span style={{ marginLeft: 8, textDecoration: todo.done ? 'line-through' : 'none' }}>{todo.text}</span>
						<button onClick={() => removeTodo(todo.id)} style={{ marginLeft: 'auto' }}>
							Remove
						</button>
					</li>
				))}
			</ul>
		</div>
	)
}

export default TodoList
