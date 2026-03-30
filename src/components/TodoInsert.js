import React, { useState } from 'react';
import './TodoInsert.scss';
import { MdAdd } from 'react-icons/md';

function TodoInsert({todos, setTodos}) {
  const [todoId, setTodoId] = useState(todos.length);
  const [value, setValue] = useState('');

  const onChange = e => {
    setValue(e.target.value);
  };

  const onInsert = () => {
    const nextId = todoId + 1;
    setTodos(
      todos.concat(
        {
          id: nextId,
          text: value,
          isDone: false,
        }
      )
    );
    setTodoId(nextId);
    setValue('');
  };

  return (
    <div className="TodoInsert">
      <input type="text" name="todoText" value={value} placeholder="할 일을 입력하세요" onChange={onChange} />
      <button type="button" onClick={onInsert}>
        <MdAdd />
      </button>
    </div>
  );
}

export default TodoInsert;