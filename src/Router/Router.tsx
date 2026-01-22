import { createBrowserRouter } from "react-router-dom";
import Start from "../Pages/Start";
import Quiz from "../Pages/Quiz";
import Result from "../Pages/Result";
import RequireUser from "../Components/RequireUser";
import Leaderboard from "../Pages/LeaderBoard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Start />,
  },
  {
  path: "/quiz",
  element: (
    <RequireUser>
      <Quiz />
    </RequireUser>
  ),
},
{
  path: "/result",
  element: (
    <RequireUser>
      <Result />
    </RequireUser>
  ),
},{
  path: "/leaderboard",
  element: <Leaderboard />,
}


]);
