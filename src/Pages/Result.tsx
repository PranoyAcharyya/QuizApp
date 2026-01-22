import { useDispatch, useSelector } from "react-redux";
import { resetQuiz, startQuiz } from "../hooks/slices/quizSlice";
import type { RootState } from "../hooks/store/Store";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Result = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {userName, score, questions, elapsedTime } = useSelector(
    (state: RootState) => state.quiz
  );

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


  useEffect(() => {
  const existing =
    JSON.parse(localStorage.getItem("leaderboard") || "[]");

  const entry = {
    userName,
    score,
    total: questions.length,
    time: elapsedTime,
    date: new Date().toISOString(),
  };

  localStorage.setItem(
    "leaderboard",
    JSON.stringify([...existing, entry])
  );
}, []);


  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 space-y-6 text-center">

        <h1 className="text-3xl font-bold text-indigo-600">
          Quiz Completed 🎉
        </h1>

        <div className="space-y-2">
          <p className="text-lg">
            <span className="font-semibold">Score:</span>{" "}
            {score} / {questions.length}
          </p>

          <p className="text-lg">
            <span className="font-semibold">Time Taken:</span>{" "}
            {formatTime(elapsedTime)}
          </p>
        </div>

        <button
          onClick={handleRestart}
          className="w-full rounded-lg bg-indigo-500 py-3 text-white font-semibold hover:bg-indigo-600 transition"
        >
          Restart Quiz
        </button>
    <button className="w-full rounded-lg bg-indigo-500 py-3 text-white font-semibold hover:bg-indigo-600 transition" onClick={()=>navigate('/leaderboard')}>See LeaderBoard</button>
      </div>
    </div>
  );
};

export default Result;
