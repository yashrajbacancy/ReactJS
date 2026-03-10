import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation, Navigate, replace } from "react-router-dom";

export default function Login() {
  const { login, isLoading, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("user");

  const from = location.state?.from?.pathname || "/dashboard";

  const handleLogin = async () => {
    await login({ username, role });
    navigate(from, { replace: true });
  };

  if (isAuthenticated) {
    return navigate( to="/dashboard" ,{replace:true} );
  }

  return (
    <>
      <h1>Login Page</h1>

      <input
        type="text"
        name="username"
        value={username}
        placeholder="username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <select name="role" value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <button disabled={isLoading || !username} onClick={handleLogin}>
        Login
      </button>

      {isLoading && <p>Logging in...</p>}
    </>
  );
}
