import { useState, useContext, createContext } from "react";
import Assignment1 from "./components/Assignment1";
import Assignment2 from "./components/Assignment2";
import Assignment3 from "./components/Assignment3";
import Assignment4 from "./components/Assignment4";
import Assignment5 from "./components/Assignment5";
import Assignment6 from "./components/Assignment6";
import Assignment7 from "./components/Assignment7";
export const ThemeContext = createContext();

function App() {
  // const [count, setCount] = useState(0)
  const [theme, setTheme] = useState("dark");

  return (
    <>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <Assignment1></Assignment1>
        <Assignment2></Assignment2>
        <Assignment3></Assignment3>
        <Assignment4></Assignment4>
        <Assignment5></Assignment5>
        <Assignment6></Assignment6>
        <Assignment7></Assignment7>
      </ThemeContext.Provider>
    </>
  );
}

export default App;
