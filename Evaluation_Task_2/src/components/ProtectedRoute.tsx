import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
function ProtectedRoute() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");
console.log(name)
  if (!name?.trim()) {
     navigate("/login");
  }
  return (
    <>
      <Outlet />
    </>
  );
}

export default ProtectedRoute;
