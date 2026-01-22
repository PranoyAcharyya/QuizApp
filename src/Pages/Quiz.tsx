import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setQuizData,
  startQuiz,
  toggleOption,
  submitAnswer,
  updateTimer,
  resetQuiz,
} from "../hooks/slices/quizSlice";

import type { RootState } from "../hooks/store/Store";
import { useNavigate } from "react-router-dom";

const Quiz = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { questions, currentIndex, status, elapsedTime, selectedOptions } =
    useSelector((state: RootState) => state.quiz);

  // Load local JSON into Redux once
  useEffect(() => {
    dispatch(setQuizData());
    dispatch(startQuiz());
  }, [dispatch]);

  useEffect(() => {
    if (status !== "in_progress") return;

    const interval = setInterval(() => {
      dispatch(updateTimer());
    }, 1000);

    return () => clearInterval(interval);
  }, [dispatch, status]);
  useEffect(() => {
    if (status === "completed") {
      navigate("/result");
    }
  }, [status, navigate]);

  if (status !== "in_progress") {
    return <p className="text-center mt-10">Quiz not started</p>;
  }

  if (!questions.length || !questions[currentIndex]) {
    return <p className="text-center mt-10">Loading quiz...</p>;
  }

  const currentQuestion = questions[currentIndex];
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleRestart = () => {
    dispatch(resetQuiz());
    dispatch(startQuiz());
    navigate("/quiz");
  };

  return (
    <div className=" min-h-screen flex flex-col items-center justify-center px-4 position-relative">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 rotate-30 bg-gradient-to-tr from-pink-500 to-indigo-500 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
        />
      </div>
      <div className="w-full max-w-xl space-y-6">
        {/* Progress Bar */}
        <div className="w-full bg-black rounded-full h-2 overflow-hidden">
          <div
            className="bg-indigo-500 h-2 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <p className="text-xl text-center text-gray-600">
          Time: {formatTime(elapsedTime)}
        </p>

        <p className="text-xl text-center text-gray-500">
          Question {currentIndex + 1} of {questions.length}
        </p>

        {/* Question */}
        <h1 className="text-2xl font-bold text-center">
          {currentQuestion.ques_title}
        </h1>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-3 border p-3 rounded-lg cursor-pointer hover:bg-indigo-50"
            >
              <input
                type={
                  currentQuestion.type === "multiple" ? "checkbox" : "radio"
                }
                name={`question-${currentQuestion.question_id}`}
                checked={selectedOptions.includes(option.id)}
                onChange={() => dispatch(toggleOption(option.id))}
              />
              <span>{option.ans}</span>
            </label>
          ))}
        </div>
        <button
          disabled={selectedOptions.length === 0}
          onClick={() => dispatch(submitAnswer())}
          className="w-full rounded-lg bg-indigo-500 py-3 text-white font-semibold
             hover:bg-indigo-600 transition disabled:opacity-50"
        >
          Next
        </button>
      </div>
      <button
        onClick={handleRestart}
        className="rounded-lg bg-indigo-500 mt-4 px-5 py-3 text-white font-semibold hover:bg-indigo-600 transition"
      >
        Restart Quiz
      </button>
    </div>
  );
};

export default Quiz;
