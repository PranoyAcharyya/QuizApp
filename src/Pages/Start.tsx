import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setUserName, startQuiz } from "../hooks/slices/quizSlice";

export default function Start() {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleStart = () => {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    dispatch(setUserName(name));
    dispatch(startQuiz())
    navigate("/quiz");
  };

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="relative isolate px-6 pt-32 lg:px-8">
        {/* TOP GRADIENT */}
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

        {/* CONTENT */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">
            Test your knowledge
          </h1>

          <p className="mt-6 text-lg font-medium text-gray-400 sm:text-xl">
            Answer questions, track your score, and challenge yourself.
          </p>

          {/* FORM */}
          <div className="mt-10 flex flex-col items-center gap-4">
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full max-w-sm rounded-lg bg-white/90 px-4 py-3 text-gray-900 
                placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <div className=" flex flex-col sm:flex items-center gap-2 flex-wrap justify-content-center">
                <button
              onClick={handleStart}
              className="rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white
                shadow hover:bg-indigo-500 transition"
            >
              Start Quiz
            </button>
             <button
              onClick={()=>navigate("/leaderboard")}
              className="rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white
                shadow hover:bg-indigo-500 transition"
            >
              See Leaderboard
            </button>

            </div>
          

          </div>
        </div>

        {/* BOTTOM GRADIENT */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
            className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 bg-gradient-to-tr from-pink-500 to-indigo-500 opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72rem]"
          />
        </div>
      </div>
    </div>
  );
}
