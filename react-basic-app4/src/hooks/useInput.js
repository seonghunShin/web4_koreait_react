// rfce 한 다음에 기본구조만 남기기

import { useState } from "react";

// 커스텀 훅
// 입력창 상태를 관리하는 커스텀 훅
// 확실하게 역할을 부여 하는것이 중요.
// 1번 어떤 값을 상태관리 할 것인가?
// 2번 어떤 함수가 필요한가? 어떤 상태변화가 필요한가?
function useInput(initValue = "") {
    const [value, setValue] = useState(initValue);

    // 입력
    const handleChange = (event) => {
        setValue(event.target.value);
    }
    // 초기화
    const reset = () => {
        setValue(initValue)
    }

    return {
        value,
        setValue,
        onchange: handleChange,
        reset
    };
}

export default useInput;
