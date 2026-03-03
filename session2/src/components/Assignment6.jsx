//use Ref Example


import { useEffect, useRef } from "react";

export default function Assignment6() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <>
      <h1>Assignment6</h1>
      <h3>useRef Example - Auto Focus</h3>
      <input ref={inputRef} type="text" placeholder="Type here..." />
    </>
  );
}
