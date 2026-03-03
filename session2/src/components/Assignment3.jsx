/*3. **useEffect dependency**
    
    Build a small “user by ID” viewer: one state for `userId`, one for
     `user`. Use `useEffect` to fetch when `userId` changes. Include cleanup so
     that if the request finishes after `userId` changed or the component unmounted,
      you don’t call `setUser`.
*/

import { useEffect, useState } from "react";

export default function UserViewer() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchUser() {
      try {
        setLoading(true);
        setUser(null);

        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`,
          { signal }
        );

        const data = await res.json();
        setUser(data);
      } catch (err) {
        if (err.name === "AbortError") {
          console.log("Request Aborted");
        } else {
          console.error("Error:", err);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchUser();

    return () => {
      controller.abort();
    };
  }, [userId]); 

  return (
    <>
  
    
    <h1>Assignment 3</h1>

      <h2>User Viewer</h2>

      <button onClick={() => setUserId(prev => prev + 1)}>
        Next User
      </button>

      <p>Current User ID: {userId}</p>

      {loading && <p>Loading...</p>}

      {user && (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    
      </>
  );
}