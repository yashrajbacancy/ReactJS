import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const handleTags = (input: string) => {
    if (input.trim() && !tags.includes(input.trim())) {
      setTags((prev) => [...prev, input.trim()]);
      console.log(tags);
    }
  };

  const removeTag = (tag: string) => {
    setTags((prev) => prev.filter((p) => p !== tag));
  };

  return (
    <>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyUp={() => handleTags(input)}
        onKeyDown={(e) => {
          console.log(e.key);
          if (e.key === " ") handleTags;
        }}
      />

      {tags.map((tag: string) => (
        <span style={{ display: "flex", flexDirection: "row" }}>
          <p>
            {tag} <button onClick={() => removeTag(tag)}>❌</button>
          </p>
        </span>
      ))}
    </>
  );
}

export default App;
