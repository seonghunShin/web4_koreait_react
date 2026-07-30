function TodoItem({ todo, onDeleteTodo, onToggleTodo }) {
    // 체크박스를 눌렀을 때 done 상태를 변경하라
  return (
    <li className={`todoItem${todo.done ? "done" : ""}`}>
        <span>{todo.text}</span>
        <input type="checkbox" checked={todo.done} onChange={() => onToggleTodo(todo.id)} />
        <button type="button" onClick={() => onDeleteTodo(todo.id)}>삭제</button>
    </li>
  );
}

export default TodoItem;