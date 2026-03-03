/* **useContext**
    
    In the sandbox, add a context (e.g. `ThemeContext` or `UserContext`), wrap part of the app in a Provider, and build a child component that
     reads the value with `useContext` and displays it (e.g. theme name or user name).
*/
import { useContext } from "react";
import { ThemeContext } from "../App";

export default function Assignment4() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <>
      <h1>Assignment 4</h1>

      <p>Current Theme: {theme}</p>
      <button onClick={() => setTheme("light")}>Switch to Light</button>
    </>
  );
}