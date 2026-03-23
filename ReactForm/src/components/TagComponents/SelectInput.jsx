const SelectInput = ({
  id,
  name,
  label,
  placeholder = "",
  value = "",
  onChange,
  onBlur,
  error,
  required = false,
  disabled = false,
  options = [],
}) => {

  function handleChange(e) {
    onChange({
      target: {
        name,
        value: e.target.value,
        type: "select",
      },
    });
  }

  function handleBlur(e) {
    onBlur?.({
      target: {
        name,
        value: e.target.value,
        type: "select",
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

      <select
        id={id}
        name={name}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={disabled}
        required={required}
        style={{
          border: `1px solid ${error ? "red" : "#ccc"}`,
          padding: "6px",
        }}
      >
        <option value="" disabled>
          {placeholder || "Select option"}
        </option>

        {options.map((option) => {
          const opt =
            typeof option === "object"
              ? option
              : { label: option, value: option };

          return (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          );
        })}
      </select>

      {error && (
        <div style={{ color: "red", fontSize: "12px" }}>
          {error}
        </div>
      )}

    </div>
  );
};

export default SelectInput;