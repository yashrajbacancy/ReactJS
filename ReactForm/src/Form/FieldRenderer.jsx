import TextInput from "../components/TagComponents/TextInput ";
import TagsInput from "../components/TagComponents/TagsInput";
import CheckboxInput from "../components/TagComponents/CheckboxInput";
import RadioInput from "../components/TagComponents/RadioInput";
import SelectInput from "../components/TagComponents/SelectInput";
import DateInput from "../components/TagComponents/DateInput";

const fieldComponents = {
  text: TextInput,
  number: TextInput,
  password: TextInput,
  email: TextInput,
  select: SelectInput,
  checkbox: CheckboxInput,
  radio: RadioInput,
  tags: TagsInput,
  date: DateInput,
};

export default function FieldRenderer({
  field,
  value,
  onChange,
  values,
  error,
  onBlur,
}) {
  const { type, name, label, placeholder, options, dependsOn, required } =
    field;

  let resolvedOptions = options;
  if (type === "select" && dependsOn) {
    const parentValue = values?.[dependsOn];
    resolvedOptions = options?.[parentValue] || [];
  }

  const Component = fieldComponents[type];

  if (!Component) {
    console.warn(`FieldRenderer: unknown field type "${type}"`);
    return null;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
      <Component
        id={name}
        type={type}
        name={name}
        label={label}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        options={resolvedOptions}
        error={error}
        required={required}
      />
    </div>
  );
}
