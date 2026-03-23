const TextInput = ({
  id = "",
  type = "text",
  name = "",
  label = "",
  placeholder = "",
  value = "",
  onChange,
  onBlur,
  error = "",
  required = false,
  disabled = false,
}) => {

  function handleChange(e) {
    onChange({
      target: {
        name,
        value: e.target.value,
        type,
      },
    });
  }

  function handleBlur(e) {
    onBlur?.({
      target: {
        name,
        value: e.target.value,
        type,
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

      <input
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        style={{
          border: `1px solid ${error ? "red" : "#ccc"}`,
          padding: "6px",
        }}
      />

      {error && (
        <div style={{ color: "red", fontSize: "12px" }}>
          {error}
        </div>
      )}

    </div>
  );
};

export default TextInput;