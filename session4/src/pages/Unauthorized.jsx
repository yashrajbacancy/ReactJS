import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div>
      <h1>403 - Unauthorized</h1>
      <p>You do not have permission to view this page.</p>
      <Link to="/">Go Home</Link>
      <br />
      <Link to="/login">Login with another account</Link>
    </div>
  );
}