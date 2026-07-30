export function createTodo(text) {
    return {
        id: String(Date.now()),
        text,
        done: false,
        createdAt: new Date().toLocaleString()
    }
}