import { useState } from "react";

function TodoEditer({ onAddTodo }) {
    // 1. text를  useState로 상태관리 해주세요.
    const [text, setText] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        // 3. 상태관리되고 있는 text를 props로 입력받은 함수에 전달.
        const trimmedText = text.trim();
        if (!trimmedText) {
            console.log("할 일을 입력해주세요.");
            return;
        }
        onAddTodo(trimmedText);
        setText("");
    }

    // 2. input창의 value를 상태관리 되고 있는 text로 변경
    // onChange가 setText를 호출해서 입력할 때 마다 text 값이 세팅
  return (
    <div>
      <form className="todoForm" onSubmit={handleSubmit}>
        <input 
            value={text}
            onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">추가</button>
      </form>
    </div>
  );
}

export default TodoEditer;
