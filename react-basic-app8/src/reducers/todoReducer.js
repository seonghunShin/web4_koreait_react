import { createTodo } from "../utils/todo";

export function todoReducer(todos, action) {
    switch(action.type) {
        case "ADD_TODO": {
            const text = action.payload.trim();
            if (!text) {
                return todos;
            }
            return [createTodo(text), ...todos];
        }
        case "TOGGLE_TODO": {
            return todos.map((todo) => todo.id === action.payload ? {...todo, done: !todo.done} : todo);
        }
        case "DELETE_TODO": {
            return todos.filter((todo) => todo.id !== action.payload);
        }
        case "CLEAR_TODO": {
            return todos.filter((todo) => !todo.done)
        }
        case "RESET_TODO": {
            return [];
        }
        default: {
            return todos;
        }
    }
}