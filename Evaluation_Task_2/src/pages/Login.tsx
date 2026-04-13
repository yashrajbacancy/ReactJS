import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const handleLogin = () => {
    localStorage.setItem("name", name);
    navigate("/dashboard");
  };
  return (
    <>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </>
  );
}

export default Login;
