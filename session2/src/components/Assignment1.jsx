
// 1. **useState**
/* Add a new component that has two pieces of state: `name` (string) and `age` (number). Render them and add buttons to
 increment age and update name from an input.*/
    


import { useState } from "react";

export default function Assignment1() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(20);

  

  return (
    <>

    <h1>Assignment 1</h1>
      <h1>Age is :{age}</h1>
      <button onClick={() => setAge((previous) => previous + 1)}>
        {" "}
        Increment Age By One
      </button>
      <br />
      <br />
      <br />

      <input
        type="text"
        name="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="What is Your name"
      />
      <p>
        Hello Good Morning {name ? name : "User"}, Your Age is {age}.
      </p>
    </>
  );
}
