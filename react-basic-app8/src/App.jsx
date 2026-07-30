import { useReducer } from 'react'
import './App.css'
import { DEFAULT_TODOS} from './util/storage'
import { todoReducer } from './reducers/todoReducer'
import TodoEditer from './components/TodoEditer'
import TodoList from './components/TodoList'

function App() {

  // useReducer를 사용해서 todos를 상태관리해주세요!
  const [todos, dispatch] = useReducer(todoReducer, DEFAULT_TODOS)

  const handleAddTodo = (text) => {
    dispatch({
      type: "ADD_TODO",
      payload: text
    });
  };

  // dispatch로 보낼 함수를 만들어야 함.
  // type과 payload를 무엇으로 할지 고민 hint는 삭제할 때 todo의 id가 필요하다.
  // todoReducer에서 삭제 부분 비어있을텐데 로직 추가, 어떤 로직을 짜볼까?
  // 삭제 버튼을 눌렀을 때 무었이 실행 되어야 하는가?
  // 그 실행되는 함수는 어디서부터 오는 것인가?
  // props를 잘 쓰라는 말.
  const handleDeleteTodo = (todoId) => {
    dispatch({
      type: "DELETE_TODO",
      payload: todoId
    });
  };

  const handleToggleTodo = (todoId) => {
    dispatch({
      type: "TOGGLE_TODO",
      payload: todoId
    });
  };

  //console.log(todos);

  return (
    <>
      <div>
        <TodoEditer 
          onAddTodo = {handleAddTodo}
        />
        <TodoList 
          todos={todos}
          onDeleteTodo={handleDeleteTodo}
          onToggleTodo={handleToggleTodo}
        />
        <button onClick={() => handleAddTodo("테스트용2")}>
          확인용 버튼
        </button>
      </div>
    </>
  );
}

export default App
