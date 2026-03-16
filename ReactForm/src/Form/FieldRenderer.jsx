import TagsInput from "./TagsInput";
export default function FieldRenderer({
  field,
  value,
  onChange,
  values,
  error,
  onBlur,
}) {
  const { type, name, label, placeholder, options, dependsOn } = field;

  let resolvedOptions = options;

  if (type === "select" && dependsOn) {
    const parentValue = values[dependsOn];
    resolvedOptions = options?.[parentValue] || [];
  }
  return (
    <div>
      {label && <label htmlFor={name}>{label}</label>}
      {type === "text" ||
      type === "number" ||
      type === "password" ||
      type === "email" ? (
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={onBlur}
        />
      ) : type === "select" ? (
        <select id={name} name={name} value={value} onChange={onChange}>
          <option value="">Select {label}</option>

          {resolvedOptions?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : type === "checkbox" ? (
        options?.map((option) => (
          <label key={option}>
            <input
              type="checkbox"
              name={name}
              value={option}
              checked={value?.includes(option)}
              onChange={onChange}
            />
            {option}
          </label>
        ))
      ) : type === "radio" ? (
        options?.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={onChange}
            />
            {option}
          </label>
        ))
      ) : type === "tags" ? (
        <TagsInput
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      ) : null}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
