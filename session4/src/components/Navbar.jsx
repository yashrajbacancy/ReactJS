import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>

      {isAuthenticated && (
        <>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </>
      )}

      {isAuthenticated && user?.role === "admin" && (
        <NavLink to="/admin">Admin</NavLink>
      )}

      {!isAuthenticated ? (
        <NavLink to="/login">Login</NavLink>
      ) : (
        <button onClick={handleLogout}>Logout</button>
      )}
    </nav>
  );
}
