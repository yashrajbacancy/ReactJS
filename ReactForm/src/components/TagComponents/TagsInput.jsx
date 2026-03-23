import { useState } from "react";

const TagsInput = ({
  id,
  name,
  label,
  value = [],
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
}) => {
  const [input, setInput] = useState("");

  function handleKeyDown(e) {
    if (e.key === "Enter" && input.trim()) {
      e.preventDefault();

      if (value.includes(input.trim())) {
        setInput("");
        return;
      }

      onChange({
        target: {
          name,
          value: [...value, input.trim()],
          type: "tags",
        },
      });

      setInput("");
    }

    if (e.key === "Backspace" && input === "" && value.length > 0) {
      onChange({
        target: {
          name,
          value: value.slice(0, -1),
          type: "tags",
        },
      });
    }
  }

  function removeTag(tag) {
    onChange({
      target: {
        name,
        value: value.filter((t) => t !== tag),
        type: "tags",
      },
    });
  }

  return (
    <div>
      {label && (
        <label htmlFor={id}>
          {label}
          {required && <span style={{ color: "red" }}> *</span>}
        </label>
      )}

      <div
        style={{
          border: `1px solid ${error ? "red" : "#ccc"}`,
          padding: "6px",
        }}
      >
        {value.map((tag) => (
          <span key={tag} style={{ marginRight: "6px" }}>
            {tag}
            {!disabled && (
              <button
                type="button"
                onClick={() => removeTag(tag)}
                style={{ marginLeft: "4px" }}
              >
                x
              </button>
            )}
          </span>
        ))}

        <input
          id={id}
          value={input}
          placeholder={placeholder}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          style={{
            border: "none",
            outline: "none",
          }}
        />
      </div>

      {error && (
        <div style={{ color: "red", fontSize: "12px" }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default TagsInput;