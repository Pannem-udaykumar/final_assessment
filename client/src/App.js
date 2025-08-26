import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.error('Failed to fetch todos:', err));
  }, []);

 
  const addTodo = async () => {
    if (title.trim() === '' || description.trim() === '') return;
    const newTodo = { title, description };

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTodo),
    });

    const saved = await res.json();
    setTodos([...todos, saved]);
    setTitle('');
    setDescription('');
  };


  const updateTodo = async (index, updatedTodo) => {
    const res = await fetch(`${API_URL}/${index}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTodo),
    });

    if (res.ok) {
      const updated = [...todos];
      updated[index] = updatedTodo;
      setTodos(updated);
    }
  };


  const deleteTodo = async (index) => {
    const res = await fetch(`${API_URL}/${index}`, {
      method: 'DELETE',
    });

    if (res.ok) {
      const filtered = todos.filter((_, i) => i !== index);
      setTodos(filtered);
    }
  };

  return (
    <div className="app-container">
      <h1>React ToDo App</h1>
      <div className="input-form">
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Enter Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button onClick={addTodo}>Add Task</button>
      </div>

      <div className="todo-list">
        {todos.map((todo, index) => (
          <TodoItem
            key={index}
            index={index}
            todo={todo}
            updateTodo={updateTodo}
            deleteTodo={deleteTodo}
          />
        ))}
      </div>
    </div>
  );
}

function TodoItem({ todo, index, updateTodo, deleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);

  const handleSave = () => {
    if (editTitle.trim() === '' || editDescription.trim() === '') return;
    updateTodo(index, { title: editTitle, description: editDescription });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setIsEditing(false);
  };

  return (
    <div className="todo-card">
      {isEditing ? (
        <>
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
          />
          <div className="actions">
            <button className="save" onClick={handleSave}>Save</button>
            <button className="cancel" onClick={handleCancel}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <h3>{todo.title}</h3>
          <p>{todo.description}</p>
          <div className="actions">
            <button className="edit" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="delete" onClick={() => deleteTodo(index)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
