import { useState } from "react";
import TaskItem from "./TaskItem"

const task = {id: 1, title: "React 공부"};

function Parents() {
    const [count, setCount] = useState(0);

    const handleToggle = ((id) => {
        console.log(id);
    }, []);

    return (
        <div>
            <button onClick={() => setCount(count + 1)}>
                부모 count: {count}
            </button>

            <TaskItem 
                task={{ id: 1, title: "React공부"}} 
                onToggle={handleToggle}
            />
        </div>
    );
}

export default Parents;