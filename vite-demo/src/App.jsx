import reactLogo from "./assets/react.svg";
import {  useState } from "react";
function App() {
  const [count,setCount]=useState(0);


  return (
    <div>
      <h1>Vite SVG Render</h1>
      <img src={reactLogo} width="200" />
      <p>count:{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={()=>setCount(count-1)}>IDecrement</button>
    </div>
  );
}

export default App;