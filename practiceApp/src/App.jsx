// // import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// // import UseState from './components/UseState'


// import { useState, useEffect } from "react";

// function App(){

//   const [count,setCount] = useState(0)

//   useEffect(()=>{

//     console.log("Effect:",count)

//     return ()=>{
//       console.log("Cleanup:",count)
//     }

//   },[count])

//   return (
//     <>
//       <h2>{count}</h2>
//       <button onClick={()=>setCount(count+1)}>+</button>
//     </>
//   )
// }

// export default App



import { useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id=setInterval(() => {
      console.log(count);
    }, 5000);

    return (()=> clearInterval(id))
  }, [count]);

  return (
    <>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  );
}


