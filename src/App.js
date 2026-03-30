import { useEffect, useState } from 'react';
import './App.css';
import TodoInsert from './components/TodoInsert';
import TodoList from './components/TodoList';
import TodoTemplate from './components/TodoTemplate';

function App() {
  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem('todos');
    return stored ?
      JSON.parse(stored)
      : [
        {id: 0, text: '', isDone: false},
      ];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const onToggle = (id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
        ? {...todo, isDone: !todo.isDone}
        : todo
      )
    );
  };

  return (
    <div className="App">
      <TodoTemplate>
        <TodoList todos={todos} setTodos={setTodos} onToggle={onToggle} />
        <TodoInsert todos={todos} setTodos={setTodos} />
      </TodoTemplate>
    </div>
  );
}

export default App;
