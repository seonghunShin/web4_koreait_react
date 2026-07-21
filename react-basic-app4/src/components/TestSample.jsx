import useCounter from "../hooks/useCounter";
import useInput from "../hooks/useInput";
import useLocalStorage from "../hooks/useLocalStorage";
import useToggle from "../hooks/useToggle";

function TestSample() {
    const nameInput = useInput("");
    const notification = useToggle(false);
    const visitCounter = useCounter(0);

    const savedName = useLocalStorage("profile-name", "")
    const handleSaveValue = () => {
        // 로컬스토리지에 저장 nameInput
        savedName.setValue(nameInput.value.trim());
    }
    const removeLocalStorage = () => {
        savedName.remove();
    }
    // remove 함수 활용해서 로컬스토리지 비우는 버튼 / 함수 만들어서 적용.
    return(
        <div>
            <input value={nameInput.value} onChange={nameInput.onchange}></input>
            <button type="button" onClick={nameInput.reset}>초기화</button>

            <input type="checkbox" checked={notification.value} onChange={notification.toggle}></input>
            <button onClick={notification.turnOn}>켜기</button>
            <button onClick={notification.turnOff}>끄기</button>

            <button onClick={visitCounter.minusCount}>-1</button>
            <p>{visitCounter.count}</p>
            <button onClick={visitCounter.plusCount}>+1</button>

            <button onClick={handleSaveValue}>저장버튼</button>
            <button onClick={removeLocalStorage}>초기화버튼</button>
        </div>
    )
}

export default TestSample;