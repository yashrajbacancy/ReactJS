const RadioInput = ({
  id,
  name,
  label,
  options = [],
  value,
  onChange,
  error,
  required = false,
  disabled = false,
}) => {

  function handleChange(optionValue) {
    onChange({
      target: {
        name,
        value: optionValue,
        type: "radio",
      },
    });
  }

  return (
    <div>

      {label && (
        <div>
          {label}
          {required && <span style={{ color: "red" }}> *</span>}
        </div>
      )}

      {options.map((option) => {
        const opt =
          typeof option === "object"
            ? option
            : { label: option, value: option };

        return (
          <label key={opt.value} style={{ display: "block" }}>
            <input
              type="radio"
              id={`${id}-${opt.value}`}
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => handleChange(opt.value)}
              disabled={disabled || opt.disabled}
              required={required}
            />
            {opt.label}
          </label>
        );
      })}

      {error && (
        <div style={{ color: "red", fontSize: "12px" }}>
          {error}
        </div>
      )}

    </div>
  );
};

export default RadioInput;