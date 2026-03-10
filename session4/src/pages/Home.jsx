import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
    const { isAuthenticated } = useAuth();

    return (
        <>
            <h1>Home Page</h1>
            <p>Welcome to the React Router Auth Demo.</p>
            
        </>
    );
}