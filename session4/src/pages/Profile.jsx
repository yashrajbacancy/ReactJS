import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <>
      <h1>Profile Page</h1>
      <p>Username: {user?.username}</p>
      <p>Role: {user?.role}</p>
    </>
  );
}
