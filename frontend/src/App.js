import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState('');

    useEffect(() => {
        axios.get('http://localhost:5000/todos')
            .then(res => setTodos(res.data))
            .catch(err => console.error(err));
    }, []);

    const addTodo = () => {
        if (!text) return;
        axios.post('http://localhost:5000/todos', { text })
            .then(res => setTodos([...todos, res.data]))
            .catch(err => console.error(err));
        setText('');
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>✅ Simple MERN Todo App</h1>
            <input 
                value={text} 
                onChange={e => setText(e.target.value)} 
                placeholder="Enter todo" 
            />
            <button onClick={addTodo}>Add</button>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>{todo.text}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;
