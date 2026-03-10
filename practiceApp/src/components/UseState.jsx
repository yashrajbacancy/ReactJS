import { useState } from "react";

export default function UseState() {
  const [count, setCount] = useState(0);

function incrementCount(){
    setCount(prevCount=>prevCount + 1)
    console.log(count) 
}
  return (
    <>
      <h2>{count}</h2>
      <button onClick={incrementCount}>Increment</button>
    </>
  );
}
