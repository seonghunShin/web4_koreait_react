// 로컬스토리지에 있는 데이터를 꺼내와서 상태관리

import { useEffect } from "react";
import { useState } from "react"

// 로컬스토리지를 비우는 등 행위 진행
function useLocalStorage(key, initValue) {
    const [value, setValue] = useState(() => getStoredValue(key, initValue));

    // 데이터 저장 수정
    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value])

    const remove = () => {
        localStorage.removeItem(key);
        setValue(initValue);
    }

    return {
        value,
        setValue,
        remove
    }
}


// 로컬스토리지에서 데이터를 꺼내오는 함수
function getStoredValue(key, initValue) {
    const storedValue = localStorage.getItem(key);

    if (storedValue === null) {
        return initValue;
    }

    return JSON.parse(storedValue)
}

export default useLocalStorage
