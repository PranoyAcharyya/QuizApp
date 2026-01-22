import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../hooks/store/Store";
import type { JSX } from "react";

const RequireUser = ({ children }: { children: JSX.Element }) => {
  const userName = useSelector(
    (state: RootState) => state.quiz.userName
  );

  if (!userName.trim()) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RequireUser;
