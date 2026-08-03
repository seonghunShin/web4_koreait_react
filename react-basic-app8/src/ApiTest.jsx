import { createTodo, deleteTodo, getTodos, updateTodoDone } from "./api/todos";

function ApiTest() {

    const getTest = async () => {
        const data = await getTodos();
        console.log(data);
    }

    const postTest = async () => {
        const data = await createTodo("API 통신으로 추가한 할 일임.");
        console.log(data);
    }

    const patchTest = async () => {
        const data = await updateTodoDone({todoId: "1", done: true});
        console.log(data);
    }

    const deleteTest = async () => {
        const data = await deleteTodo("1");
        console.log(data);
    }

  return (
    <div>
      <button onClick={getTest}>GET테스트</button>
      <button onClick={postTest}>POST테스트</button>
      <button onClick={patchTest}>PATCH테스트</button>
      <button onClick={deleteTest}>DELETE테스트</button>
    </div>
  );
}

export default ApiTest;