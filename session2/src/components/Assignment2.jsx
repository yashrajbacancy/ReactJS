// 2. **useEffect + cleanup**
/*    Create a component that starts a `setInterval` when it mounts, updates a counter every second, and clears the interval
 in a `useEffect` cleanup. Unmount the component (e.g. toggle with a button) and confirm the interval stops (no console
  errors or extra ticks).*/

import { useEffect, useState } from "react";

export default function Assignment2() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Timer Mounted");

    const interval = setInterval(() => {
      console.log("Tick");
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      console.log("Timer Unmounted");
      clearInterval(interval);
    };
  }, []);

  return(

    <>
    <h1>Assignment 2</h1>
    <h2>Seconds: {count}</h2>
  </>
  )
}
