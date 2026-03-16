import { useEffect } from "react";
import FieldRenderer from "./FieldRenderer";
import { useFormContext } from "./FormContext";

export default function FormRenderer() {
  const {
    values,
    errors,
    handleChange,
    handleBlur,
    handleSubmit,
    clearForm,
    validationMode,
    setValidationMode,
    formConfig,
    validateEngine,
    setValidateEngine,
  } = useFormContext();

  useEffect(() => {
    clearForm();
  }, [validationMode]);

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div>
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
          <option value="zod">Zod Schema Validation</option>
        </select>

        <button type="button" onClick={clearForm}>
          Clear Form
        </button>
      </div>

      {formConfig.fields.map((field) => {
        if (field.dependsOn) {
          const parentValue = values[field.dependsOn];
          if (!parentValue) return null;
        }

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
