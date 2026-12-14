import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import "../style/sessionCheck.scss";

const ProtectedRoute = ({ children }) => {
  const { user, authChecked } = useAuth();

  if (!authChecked) {
    return (
      <main className="ds-session-check">
        <h1 className="ds-session-check__title">Loading...</h1>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
