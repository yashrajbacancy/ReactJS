import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
    const { user } = useAuth();

    return (
        <>
            <h1>Welcome to Dashboard, {user?.username}!</h1>
        </>
    );
}