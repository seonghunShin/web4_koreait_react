import { useState } from "react"

// true / false를 관리하는 커스텀 훅
function useToggle(initValue = false) {
    const [value, setValue] = useState(initValue);
  // useState로 value라는 변수를 관리
  // default는 false

  // 함수1 turnOn
  // 현재 value를 true
    const turnOn = () => {
        setValue(true);
    }

  // 함수2 turnOff
  // 현재 value를 false
    const turnOff = () => {
        setValue(false);
    }

  // 함수3 toggle
  // 현재 value를 뒤집기
    const toggle = () => {
        setValue((toggleValue) => !toggleValue);
    }

  // return으로 필요한 값다 넘기기
    return {
        value,
        setValue,
        turnOff,
        turnOn,
        toggle
    };
}

export default useToggle;