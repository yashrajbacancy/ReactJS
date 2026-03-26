import React from "react";
import { useState } from "react";
import Pagination from "./components/Pagination";
import InfiniteScrollUsers from "./components/InfiniteScrollUsers";
function App() {
  const [choice, setChoice] = useState("");
  return (
    <>
      <select name="" id="" onChange={(e) => setChoice(e.target.value)}>
        <option value="">Select</option>

        <option value="pagination">Pagination</option>
        <option value="scrolling">Scrolling</option>
      </select>

      {choice == "pagination" ? <Pagination /> : <InfiniteScrollUsers />}
    </>
  );
}

export default App;
