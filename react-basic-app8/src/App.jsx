import { useEffect, useMemo, useReducer, useState } from "react";

import { todoReducer } from "./reducers/todoReducer";
import { loadTodos, saveTodos, removeTodos } from "./utils/storage";
import {
  TODO_FILTERS,
  getFilteredTodos,
  getTodoStats,
} from "./utils/todo";
import "./App.css";
import Header from "./components/Header";
import TodoStats from "./components/TodoStats";
import TodoFilter from "./components/TodoFilter";
import TodoList from "./components/TodoList";
import TodoEditor from "./components/TodoEditor";

function App() {

  // todos default 세팅값을 loadTodo로 변경 해야겠다..

  // useReducer를 사용해서 todos를 상태관리해주세요!
  const [todos, dispatch] = useReducer(todoReducer, undefined, loadTodos);
  const [filter, setFilter] = useState(TODO_FILTERS.ALL); // 전체보기, 완료 전 상태, 완료 후 상태

  // 필터가 처리 된 todo
  // todo.done 상태를 기준으로
  // done이라면 ACTIVE에서는 안보여야함.
  // done이려면 COMPLETED 상태에서 보여야 함.
  // todos와 filter가 변경될 때만 해당 함수를 호출하도록 해주세요.
  const filteredTodos = useMemo(
    () => getFilteredTodos(todos, filter),
    [todos, filter]
  );

  const stats = useMemo(() => getTodoStats(todos), [todos]);

  // todos가 변화할 때마다 localstorage에 올려야하니
  // saveTodos를 호출하면 되겠다..
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const handleAddTodo = (text) => {
    dispatch({
      type: "ADD_TODO",
      payload: text,
    });
  };

  // dispatch로 보낼 함수를 만들어야 함.
  // type과 payload를 무엇으로 할지 고민 hint는 삭제할 때 todo의 id가 필요하다.
  // todoReducer에서 삭제 부분 비어있을텐데 로직 추가, 어떤 로직을 짜볼까?
  // 삭제 버튼을 눌렀을 때 무었이 실행 되어야 하는가?
  // 그 실행되는 함수는 어디서부터 오는 것인가?
  // props를 잘 쓰라는 말.
  const handleToggleTodo = (todoId) => {
    dispatch({
      type: "TOGGLE_TODO",
      payload: todoId,
    });
  };

  const handleDeleteTodo = (todoId) => {
    dispatch({
      type: "DELETE_TODO",
      payload: todoId,
    });
  };

  const handleClearCompleted = () => {
    dispatch({
      type: "CLEAR_COMPLETED",
    });
  };

  // 리셋이 되는 순간 removeTodos도 호출 되어야함.
  const handleResetTodos = () => {
    const confirmed = window.confirm("모든 할 일을 삭제하시겠습니까?");

    if (!confirmed) {
      return;
    }

    removeTodos();

    dispatch({
      type: "RESET_TODOS",
    });

    setFilter(TODO_FILTERS.ALL);
  };

  return (
    <main className="app">
      <Header />

      <TodoEditor onAddTodo={handleAddTodo} />

      <TodoStats stats={stats} />

      <TodoFilter
        currentFilter={filter}
        onChangeFilter={setFilter}
      />

      <TodoList
        todos={filteredTodos}
        filter={filter}
        onToggleTodo={handleToggleTodo}
        onDeleteTodo={handleDeleteTodo}
      />

      <section className="actionCard">
        <button
          type="button"
          onClick={handleClearCompleted}
          disabled={stats.completedCount === 0}
        >
          완료 항목 삭제
        </button>

        <button
          type="button"
          className="danger"
          onClick={handleResetTodos}
          disabled={stats.totalCount === 0}
        >
          전체 초기화
        </button>
      </section>
    </main>
  );
}

export default App;