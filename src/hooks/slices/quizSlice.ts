import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { QuizQuestion } from "../../typescript/Interfaces/quiz.interfaces";
import QuizData from "../../quizData/QuizData";

type QuizStatus = "not_started" | "in_progress" | "completed";

interface QuizState {
  userName: string;
  questions: QuizQuestion[];
  currentIndex: number;
  score: number;
  status: QuizStatus;
  startTime: number | null;
  elapsedTime: number;
  selectedOptions: number[];
}

const initialState: QuizState = {
  userName: "",
  questions: [],
  currentIndex: 0,
  score: 0,
  status: "not_started",
  startTime: null,
  elapsedTime: 0,
  selectedOptions: [],
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    setUserName(state, action: PayloadAction<string>) {
      state.userName = action.payload;
    },

    setQuizData(state) {
      state.questions = QuizData;
    },

    startQuiz(state) {
      state.status = "in_progress";
      state.currentIndex = 0;
      state.score = 0;
      state.startTime = Date.now();
      state.elapsedTime = 0;
    },
    updateTimer(state) {
      if (state.startTime) {
        state.elapsedTime = Math.floor((Date.now() - state.startTime) / 1000);
      }
    },
    toggleOption(state, action) {
      const optionId = action.payload;
      const currentQuestion = state.questions[state.currentIndex];

      // If question is MULTIPLE choice
      if (currentQuestion.type === "multiple") {
        if (state.selectedOptions.includes(optionId)) {
          state.selectedOptions = state.selectedOptions.filter(
            (id) => id !== optionId,
          );
        } else {
          state.selectedOptions.push(optionId);
        }
      }
      // Otherwise SINGLE choice (default)
      else {
        state.selectedOptions = [optionId];
      }
    },
    submitAnswer(state) {
      const currentQuestion = state.questions[state.currentIndex];

      // If multiple-choice question → use correct_ans_ids
      // Else fallback to old ans_id
      const correctAnswers = currentQuestion.correct_ans_ids ?? [
        currentQuestion.ans_id,
      ];

      const isCorrect =
        correctAnswers.sort().join(",") ===
        state.selectedOptions.sort().join(",");

      if (isCorrect) {
        state.score += 1;
      }

      // reset selected options
      state.selectedOptions = [];

      // move to next question
      state.currentIndex += 1;

      if (state.currentIndex >= state.questions.length) {
        state.status = "completed";
      }
    },

    answerQuestion(state, action: PayloadAction<{ selectedOptionId: number }>) {
      const currentQuestion = state.questions[state.currentIndex];

      if (currentQuestion.ans_id === action.payload.selectedOptionId) {
        state.score += 1;
      }

      state.currentIndex += 1;

      if (state.currentIndex >= state.questions.length) {
        state.status = "completed";
      }
    },

    resetQuiz(state) {
      state.currentIndex = 0;
      state.score = 0;
      state.status = "not_started";
    },
  },
});

export const {
  setUserName,
  setQuizData,
  startQuiz,
  toggleOption,
  submitAnswer,
  answerQuestion,
  resetQuiz,
  updateTimer,
} = quizSlice.actions;

export default quizSlice.reducer;
