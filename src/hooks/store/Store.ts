import { configureStore } from "@reduxjs/toolkit";
import quizReducer from "../slices/quizSlice"

export const Store = configureStore({
  reducer: {
    quiz: quizReducer,
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;
