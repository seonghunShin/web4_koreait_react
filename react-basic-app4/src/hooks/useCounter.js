// counter 상태 관리

import { useState } from "react"

function useCounter(initValue = 0) {
    // 숫자 1커지게 1작아지게 0으로 reset
    // 3개의 함수와 나머지 기타 제작
    const [count, setCount] = useState(initValue);

    const plusCount = () => {
        setCount((prevCount) => prevCount + 1);
    }

    const minusCount = () => {
        setCount((prevCount) => prevCount - 1);
    }

    const reset = () => {
        setCount(initValue);
    }

    return {
        count,
        setCount,
        plusCount,
        minusCount,
        reset
    };
}

export default useCounter;