import { useState } from 'react';
import '../styles/TodoApp.css';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Handle input change (controlled input)
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  // Add todo
  const handleAddTodo = () => {
    // Prevent adding empty todos
    if (inputValue.trim() === '') return;

    // Create new todo object with unique id
    const newTodo = {
      id: Date.now(),
      text: inputValue
    };

    // Add new todo to array without modifying directly
    setTodos([...todos, newTodo]);

    // Clear input field
    setInputValue('');
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  // Delete todo
  const handleDeleteTodo = (id) => {
    // Use filter to remove item
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-container">
      <h1>My Todo App</h1>
      
      {/* Input and Add Button */}
      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder="Add a new task..."
          className="todo-input"
        />
        <button
          onClick={handleAddTodo}
          disabled={inputValue.trim() === ''}
          className="add-button"
        >
          Add
        </button>
      </div>

      {/* Conditional Rendering */}
      <div className="todo-list-section">
        {todos.length === 0 ? (
          <p className="empty-message">No tasks yet</p>
        ) : (
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <span className="todo-text">{todo.text}</span>
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="delete-button"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
