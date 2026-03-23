const CheckboxInput = ({
  id,
  name,
  label,
  options = [],
  value = [],
  onChange,
  error,
  required = false,
  disabled = false,
}) => {
  function handleChange(optionValue) {
    const updatedValues = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue];

    onChange({
      target: {
        name,
        value: updatedValues,
        type: "checkbox",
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

      {options.map((option) => (
        <label key={option.value} style={{ display: "block" }}>
          <input
            type="checkbox"
            id={`${id}-${option.value}`}
            name={name}
            value={option.value}
            checked={value.includes(option.value)}
            onChange={() => handleChange(option.value)}
            disabled={disabled || option.disabled}
          />
          {option.label}
        </label>
      ))}

      {error && <div style={{ color: "red", fontSize: "12px" }}>{error}</div>}
    </div>
  );
};

export default CheckboxInput;
