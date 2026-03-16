import { useEffect, useState, ChangeEvent } from "react";
import Dashboard from "./components/Dashboard";
import useLocalStorage from "./utils/customHooks/useLocalStorage";
import withAuth from "./utils/withAuth";
import useDebounce from "./utils/customHooks/useDebounce";

function App() {
  // Theme stored in localStorage
  const [theme, setTheme] = useLocalStorage<string>("theme", "light");

  // Search query state
  const [query, setQuery] = useState<string>("");

  // Debounced query
  const debouncedQuery = useDebounce<string>(query, 500);

  // Token stored in localStorage
  const [token, setToken] = useLocalStorage<string | null>("token", null);

  // Wrap Dashboard with authentication
  const AuthenticatedDashboard = withAuth(Dashboard);

  const handleLogin = (): void => {
    setToken("a23j4k5l6m7n8o9p0");
  };

  const handleLogout = (): void => {
    setToken(null);
  };

  useEffect(() => {
    if (debouncedQuery) {
      console.log("API Call with query:", debouncedQuery);
    }
  }, [debouncedQuery]);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>): void => {
    setQuery(e.target.value);
  };

  return (
    <>
      <AuthenticatedDashboard token={token} />

      <h1>Theme: {theme}</h1>

      <button
        onClick={() =>
          setTheme((prev) => (prev === "light" ? "dark" : "light"))
        }
      >
        Change Theme
      </button>

      <input
        type="text"
        value={query}
        placeholder="Search..."
        onChange={handleSearch}
      />

      <button onClick={handleLogin}>Login</button>
      <button onClick={handleLogout}>Logout</button>
    </>
  );
}

export default App;