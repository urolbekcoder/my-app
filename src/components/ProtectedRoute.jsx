import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ children, role }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <h3 className="text-center mt-5">Loading...</h3>;

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (role && user.role !== role) {
    return <h3 className="text-danger text-center mt-5">Ruxsat yo‘q!</h3>;
  }

  return children;
}

export default ProtectedRoute;