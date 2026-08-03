const BASE_URL = "http://localhost:4000/todos"

async function handleResponse(response) {
    if (!response.ok) {
        throw new Error("요청을 처리하지 못했습니다.");
    }
    const text = await response.text();
    if (!text) {
        return null
    }
    return JSON.parse(text);
}
// getTodos : todo 조회 Method -> GET, url -> /todos
// REST API, GET
export async function getTodos() {
    const response = await fetch(BASE_URL);
    return handleResponse(response); 
}
// createTodo : todo 생성 Method -> POST, url -> /todos
export async function createTodo(text) {
    const response = await fetch(BASE_URL, {
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify({
            id : String(Date.now()),
            text,
            done: false,
            createdAt : new Date().toLocaleString()
        })
    })

    return handleResponse(response);
}
// updateTodoDone : todo 수정 Method --> PATCH, /todos/{todoId}, 수정할 값
export async function updateTodoDone({todoId, done}) {
    const response = await fetch(`${BASE_URL}/${todoId}`, {
        method : "PATCH",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify({
            done
        })
    })
    return handleResponse(response);
}
// deleteTodo : todo 삭제 Method --> DELETE, url --> /todos/{todoId}
export async function deleteTodo(todoId) {
    const response = await fetch(`${BASE_URL}/${todoId}`, {
        method : "DELETE"
    });
}