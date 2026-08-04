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
import ApiTest from "./ApiTest";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "./constants/queryKeys";
import { createTodo, deleteTodo, getTodos, updateTodoDone } from "./api/todos";
import { toast } from "react-toastify";

function App() {

  // todos default 세팅값을 loadTodo로 변경 해야겠다..

  // useReducer를 사용해서 todos를 상태관리해주세요!
  // const [todos, dispatch] = useReducer(todoReducer, undefined, loadTodos);
  const [filter, setFilter] = useState(TODO_FILTERS.ALL); // 전체보기, 완료 전 상태, 완료 후 상태
  const queryClient = useQueryClient();

  // useQuery
  // --> API 통신 + 상태관리
  // --> 서버한테 데이터 줘, 데이터 추가해줘
  // --> data : todos = []
  const {
    data : todos = [],
    isPending,
    isFetching,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey : queryKeys.todos,
    queryFn : getTodos
  }); // api 통신으로 꺼내온 값.

  // 필터가 처리 된 todo
  // todo.done 상태를 기준으로
  // done이라면 ACTIVE에서는 안보여야함.
  // done이려면 COMPLETED 상태에서 보여야 함.
  // todos와 filter가 변경될 때만 해당 함수를 호출하도록 해주세요.
  const filteredTodos = useMemo(
    () => getFilteredTodos(todos, filter),
    [todos, filter]
  );

  // ReactQuery 통신을 해야하는 상황에서 상태관리를 도와주는 것.
  // UseState만 사용해서 상태관리를 하려면 코드가 불편하고 길어지기에 ReactQuery를 사용한다.
  const stats = useMemo(() => getTodoStats(todos), [todos]);

  // todos가 변화할 때마다 localstorage에 올려야하니
  // saveTodos를 호출하면 되겠다..
  // useEffect(() => {
  //   saveTodos(todos);
  // }, [todos]);

  // 추가란
  // API 통신으로 추가를 해야함! useMutation
  const createMutation = useMutation({
    // 어떤 함수 호출할지
    mutationFn: createTodo,
    // 통신이 성공했을 때
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: queryKeys.todos}) // 설정 안해도 에러는 안나는데 같은 요청에 대해서 여러번 못하게 하려고 추가함.
      toast.success("할 일이 추가 되었습니다.")
    },
    // 통신이 실패했을 때
    onError: () => {
      toast.error("할 일을 추가하지 못하였습니다.")
    }
  });

  // 호출 타겟 함수 api/todo.js에 있는 deleteTodo 위에 createMutation 참고해서 만들어 보세요.
  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: queryKeys.todos})
      toast.success("삭제를 완료하였습니다.");
    },
    onError: () => {
      toast.error("삭제를 하지 못하였습니다.");
    }
  });

  // updateTodoDone 이라는 함수를 호출 해야 합니다.
  // 기타 작업은 동일합니다.
  // 하단에 보이는 handleToggleTodo에 적용 --> 일반 mutate 사용
  // handleToggleTodo에 적용할 때 고민할 것은 매개변수를 어떤 데이터를 넘겨줄지!
  const updateMutation = useMutation({
    mutationFn: updateTodoDone,
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: queryKeys.todos})
      toast.success("수정을 완료하였습니다.")
    },
    onError: () => {
      toast.error("수정을 하지 못하였습니다.")
    }
  })

  const handleAddTodo = async (text) => {
    // dispatch({
    //   type: "ADD_TODO",
    //   payload: text,
    // });
    await createMutation.mutateAsync(text)
  };

  // dispatch로 보낼 함수를 만들어야 함.
  // type과 payload를 무엇으로 할지 고민 hint는 삭제할 때 todo의 id가 필요하다.
  // todoReducer에서 삭제 부분 비어있을텐데 로직 추가, 어떤 로직을 짜볼까?
  // 삭제 버튼을 눌렀을 때 무었이 실행 되어야 하는가?
  // 그 실행되는 함수는 어디서부터 오는 것인가?
  // props를 잘 쓰라는 말.
  const handleToggleTodo = (todo) => {
    // dispatch({
    //   type: "TOGGLE_TODO",
    //   payload: todoId,
    // });
    console.log(todo.id);
    updateMutation.mutate({todoId: todo.id, done: !todo.done});
  };

  const handleDeleteTodo = (todoId) => {
    deleteMutation.mutate(todoId);
    // mutateAsync는 async가 적용되어서 결과를 기다리는 함수
    // 그냥 mutate는 async가 아니기 때문에 결과를 기다리지 않습니다.
    // 결과를 기다릴 필요가 없는 요청은 일반 mutate를 사용하시면 됩니다.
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
      <ApiTest />
    </main>
  );
}

export default App;