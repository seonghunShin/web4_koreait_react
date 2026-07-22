import { useMemo } from "react";
import { useContext } from "react";
import { useState } from "react";
import { createContext } from "react";

const UserContext = createContext(null);

const initUser = {
    name : "신성훈",
    email : "email00@gmail.com",
    role : "수강생"
}

function UserProvider({ children }) {
    // 1. 변수 user를 useState로 관리 기본값은 initUser
    const [user, setUser] = useState(initUser);

    // 2. 함수 updateRole role을 입력 받을것임.
    // setUser를 통해 기존 객체에 role만 변경
    // ...으로 하는 방법이 있었음
    const updateRole = (role) => {
        setUser((prevUser) => ({...prevUser, role}));
    }
    // 3. 함수 updateName name을 입력 받을것임.
    // setUser를 통해 기존 객체에 name만 변경
    // ...으로 하는 방법이 있었음.
    const updateName = (name) => {
        setUser((prevUser) => ({...prevUser, name}));
    }
    // 4. 함수 resetUser
    // initUser로 다시 초기화
    const resetUser = () => {
        setUser(initUser);
    }
    // 5. value를 만들어주세요
    // user, updateRole, updatename, resetUser
    // user가 변경될때만 렌더링되도록
    const value = useMemo(() => ({
        user,
        updateRole,
        updateName,
        resetUser
    }), [user]);

    return (
        // 6. children에게 value를 넘긴다 ... Provider를 통해서..
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {

    const context = useContext(UserContext);

    if (!context) {
        throw new Error("useTheme를 잘못 사용 중");
    }
    
    return context;
}

export default UserProvider;