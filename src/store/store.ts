import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import ButtonReducer from "./buttonSlice";
import todoListReducer from "./todolistSlice";
import overlayReducer from "./overlaySlice";
import drawerReducer from "./drawerSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    button: ButtonReducer,
    todoList: todoListReducer,
    overlay: overlayReducer,
    drawer: drawerReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
