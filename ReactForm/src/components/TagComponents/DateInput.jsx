import { useState } from "react";

const DateInput = ({
  id = "",
  name = "",
  label = "",
  value = "",
  onChange,
  onBlur,
  error = "",
  required = false,
  disabled = false,
  min,        
  max,        
  placeholder = "Select date",
}) => {

  function handleChange(e) {
    onChange({
      target: {
        name,
        value: e.target.value,
        type: "date",
      },
    });
  }

  function handleBlur(e) {
    onBlur?.({
      target: {
        name,
        value: e.target.value,
        type: "date",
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

      <input
        id={id}
        type="date"
        name={name}
        value={value}
        min={min}
        max={max}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={disabled}
        required={required}
      />

      {(min || max) && !error && (
        <div>
          {min && max
            ? `Between ${min} and ${max}`
            : min
            ? `From ${min}`
            : `Until ${max}`}
        </div>
      )}

      {error && (
        <div style={{ color: "red", fontSize: "12px" }}>
          {error}
        </div>
      )}

    </div>
  );
};

export default DateInput;