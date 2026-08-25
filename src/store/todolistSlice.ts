import { createSlice } from "@reduxjs/toolkit";
import { type PayloadAction } from "@reduxjs/toolkit";

export type FilterStatus = "all" | "active" | "completed";

export interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TodoListState {
    items: Todo[];
    filter: FilterStatus;
}

const initialState: TodoListState = {
    items: [],
    filter: "all",
};

export const todoListSlice = createSlice({
    name: "todoList",
    initialState,
    reducers: {
        addTodo: (state, action: PayloadAction<string>) => {
            const text = action.payload.trim();
            if (text) {
                state.items.push({
                    id: Date.now(),
                    text,
                    completed: false,
                });
            }
        },
        toggleTodo: (state, action: PayloadAction<number>) => {
            const todo = state.items.find((item) => item.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            };
        },
        deleteTodo: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
        },
        filterTodos: (state, action: PayloadAction<FilterStatus>) => {
            state.filter = action.payload;
        },
    },
});

export const { addTodo, toggleTodo, deleteTodo, filterTodos } = todoListSlice.actions;
export default todoListSlice.reducer;