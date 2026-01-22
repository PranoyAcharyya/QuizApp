import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface LeaderboardEntry {
  userName: string;
  score: number;
  total: number;
  time: number;
  date: string;
}

const Leaderboard = () => {
  const [data, setData] = useState<LeaderboardEntry[]>([]);
const navigate = useNavigate();
  useEffect(() => {
    const stored = JSON.parse(
      localStorage.getItem("leaderboard") || "[]"
    );

    stored.sort((a: LeaderboardEntry, b: LeaderboardEntry) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.time - b.time;
    });

    setData(stored);
  }, []);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen flex flex-col gap-2 justify-center items-center px-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold text-center mb-4">
          Leaderboard 🏆
        </h1>

        {data.length === 0 ? (
          <p className="text-center text-gray-500">
            No attempts yet
          </p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th>Name</th>
                <th>Score</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, i) => (
                <tr key={i} className="border-b">
                  <td>{item.userName}</td>
                  <td>{item.score}/{item.total}</td>
                  <td>{formatTime(item.time)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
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
       <button className=" rounded-lg bg-indigo-500 mt-3 px-5 py-3 text-white font-semibold hover:bg-indigo-600 transition" onClick={()=>navigate('/')}>Start New Quiz</button>
    </div>
  );
};

export default Leaderboard;
