import React from 'react';
import { MdCheckBox, MdCheckBoxOutlineBlank, MdRemoveCircleOutline } from 'react-icons/md';
import './TodoListItem.scss';

function TodoListItem({id, text, isDone, todos, setTodos, onToggle}) {
  const onRemove = (id) => {
    window.confirm('할 일을 삭제하시겠습니까?') &&
    setTodos(
      todos.filter(todo => todo.id !== id)
    );
  };

  return (
    <div className="TodoListItem">
      <div className="checkbox" onClick={() => onToggle(id)}>
        {isDone ?
          <MdCheckBox />
          : <MdCheckBoxOutlineBlank />
        }
      </div>
      <p>{text}</p>
      <div className="remove">
        <MdRemoveCircleOutline onClick={() => onRemove(id)} />
      </div>
    </div>
  );
}

export default TodoListItem;