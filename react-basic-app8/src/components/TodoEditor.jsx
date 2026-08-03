import { useRef, useState } from "react";

function TodoEditor({ onAddTodo }) {
  const inputRef = useRef(null);
  // 1. text를  useState로 상태관리 해주세요.
  const [text, setText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    // 3. 상태관리되고 있는 text를 props로 입력받은 함수에 전달.
    const trimmedText = text.trim();

    if (!trimmedText) {
      setErrorMessage("할 일을 입력해주세요.");
      inputRef.current.focus();
      return;
    }

    await onAddTodo(trimmedText);
    setText("");
    setErrorMessage("");
    inputRef.current.focus();
  };

  // 2. input창의 value를 상태관리 되고 있는 text로 변경
  // onChange가 setText를 호출해서 입력할 때 마다 text 값이 세팅
  return (
    <section className="editorCard">
      <form className="todoForm" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="할 일을 입력하세요"
        />

        <button type="submit">
          추가
        </button>
      </form>

      {errorMessage &&<p className="formError">{errorMessage}</p>}
    </section>
  );
}

export default TodoEditor;