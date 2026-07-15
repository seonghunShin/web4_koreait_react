import { useEffect, useState } from "react";

function TimerBox() {
    const [second, setSecond] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    // useEffect(() => {
    //     const timerId = setInterval(() => {
    //         console.log("타이머 실행");
    //     }, 1000);

    //     return () => {
    //         clearInterval(timerId);
    //     }; // cleanUP으로 등록
    //     // 컴포넌트가 삭제될 때 cleanUP을 호출한다.
    // })
    useEffect(() => {
        if (isRunning === false) {
            return;
        }

        const timerId = setInterval(() => {
            setSecond((prevSecond) => prevSecond + 1);
        }, 1000);

        return () => {
            clearInterval(timerId);
        }
    }, [isRunning])

    const handleToggle = () => {
        // isRunning 상태를 뒤집어 줘야함.
        setIsRunning((prevIsRunning) => !prevIsRunning);
    }

    // handleReset 함수에서는 second와 isRunning 초기화
    const handleReset = () => {
        setSecond(0);
        setIsRunning(false);
    }

    return (
        <div>
            <p>현재 카운트 {second} 초</p>
            <button type="button" onClick={handleToggle}>{isRunning ? "정지" : "시작"}</button>
            <button type="button" onClick={handleReset}>초기화</button>
        </div>
    );
}

export default TimerBox;