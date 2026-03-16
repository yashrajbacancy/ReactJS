import { useState } from "react";
import { useFormContext } from "./FormContext";
export default function TagsInput({ name, value = [], onChange, placeholder }) {
  const { input, setInput } = useFormContext();

  function handleKeyDown(e) {
    if (e.key === "Enter" && input.trim()) {
      e.preventDefault();

      const newTags = [...value, input.trim()];

      onChange({
        target: {
          name,
          value: newTags,
          type: "tags"
        }
      });

      setInput("");
    }
  }

  function removeTag(tag) {
    const updated = value.filter(t => t !== tag);

    onChange({
      target: {
        name,
        value: updated,
        type: "tags"
      }
    });
  }

  return (
    <div className="tags-container">
      <div className="tags-list">
        {(Array.isArray(value) ? value : []).map(tag => (
          <span key={tag} className="tag">
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
            >
              ×
            </button>
          </span>
        ))}
      </div>

      <input
        value={input}
        placeholder={placeholder}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}