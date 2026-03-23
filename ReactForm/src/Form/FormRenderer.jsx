import { useEffect, useState } from "react";
import FieldRenderer from "./FieldRenderer";
import validateField from "./validation";
import { formSchema } from "./schema";

export default function FormRenderer({ formConfig }) {
  const [validationMode, setValidationMode] = useState("onSubmit");
  const [validateEngine, setValidateEngine] = useState("manual");
  const [errors, setErrors] = useState({});
  const [values, setValues] = useState(() => getInitialValues());

  function getInitialValues() {
    const initial = {};
    formConfig.fields.forEach((field) => {
      initial[field.name] =
        field.type === "checkbox" || field.type === "tags" ? [] : "";
    });
    return initial;
  }

  useEffect(() => {
    clearForm();
  }, [validationMode]);

  function handleChange(e) {
    const { name, value, type } = e.target;

    setValues((prev) => {
      const updatedValues = { ...prev, [name]: value };

      if (validationMode === "onChange") {
        const field = formConfig.fields.find((f) => f.name === name);
        if (field) {
          const error = validateField(field, updatedValues[name], updatedValues);
          setErrors((prev) => ({ ...prev, [name]: error }));
        }
      }

      return updatedValues;
    });
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    if (validationMode !== "onBlur") return;

    const field = formConfig.fields.find((f) => f.name === name);
    if (!field) return;

    const error = validateField(field, value, values);
    setErrors((prev) => ({ ...prev, [name]: error }));
  }

  function clearForm() {
    setValues(getInitialValues());
    setErrors({});
  }

  function validateWithZod(values) {
    const result = formSchema.safeParse(values);
    if (result.success) return {};

    const zodErrors = {};
    result.error.issues.forEach((issue) => {
      const field = issue.path[0];
      // first error per field wins
      if (!zodErrors[field]) zodErrors[field] = issue.message;
    });
    return zodErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors =
      validateEngine === "zod"
        ? validateWithZod(values)
        : (() => {
            const errs = {};
            formConfig.fields.forEach((field) => {
              const error = validateField(field, values[field.name], values);
              if (error) errs[field.name] = error;
            });
            return errs;
          })();

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Form submitted successfully!");
      clearForm();
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit}>

      <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        <select
          value={validationMode}
          onChange={(e) => setValidationMode(e.target.value)}
        >
          <option value="onSubmit">onSubmit</option>
          <option value="onBlur">onBlur</option>
          <option value="onChange">onChange</option>
        </select>

        <select
          value={validateEngine}
          onChange={(e) => setValidateEngine(e.target.value)}
        >
          <option value="manual">Manual Validation</option>
          <option value="zod">Zod Validation</option>
        </select>

        <button type="button" onClick={clearForm}>
          Clear
        </button>
      </div>

      {formConfig.fields.map((field) => {
        if (field.dependsOn && !values[field.dependsOn]) return null;

        return (
          <FieldRenderer
            key={field.name}
            field={field}
            value={values[field.name]}
            values={values}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors[field.name]}
          />
        );
      })}

      <button type="submit">Submit</button>
    </form>
  );
}