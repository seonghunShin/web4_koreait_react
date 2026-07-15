import { useState } from "react";

// input창 이름 받는다고 가정
function NameForm() {
    const [name, setName] = useState("");

    const handleChange = (event) => {
        setName(event.target.value);
    }

    // 입력한 값을 trim으로 공백 제거 하고
    // 입력 하지 않았을 경우 입력창의 길이가 > 0 ? 확인 해보는 것
    // name이 변화 할 때마다 새로 그려준다.
    const trimmedName = name.trim();
    const hasName = trimmedName.length > 0;
    const handleReset = (event) => {
        setName(event.target.value);
    }

    return(
        <div>
            <input value={name} onChange={handleChange}></input>
            {
                hasName ? (<p>{trimmedName} 반갑습니다.</p>) : (<p>이름을 입력해주세요.</p>)
            }
            <button value={name} onChange={handleReset}>초기화 버튼</button>
        </div>
    );

}

export default NameForm

// useState 등등
// 컴포넌트의 맨 위부터 맨 아래까지 로딩이 되는데 이러면 쓸데없는 작업을 많이해서 성능 저하가 됨.
// 그래서 변화가 필요한 부분에서만 로딩이 되게 해야함.