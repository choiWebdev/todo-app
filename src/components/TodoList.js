import TodoListItem from './TodoListItem';
import './TodoList.scss';
import { IoMdAlert } from 'react-icons/io';

function TodoList({todos, setTodos, onToggle}) {
  return (
    <div className="TodoList">
      {todos.length ?
        todos.map(todo => (
          <TodoListItem key={todo.id} id={todo.id} text={todo.text} isDone={todo.isDone} todos={todos} setTodos={setTodos} onToggle={onToggle} />
        ))
        :
        <div className="TodoListItemEmpty">
          <IoMdAlert />
          등록된 할 일이 없습니다
        </div>
      }
    </div>
  );
}

export default TodoList