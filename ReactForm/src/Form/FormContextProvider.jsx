import { useState } from "react";
import validateField from "./validation";
import { FormContext } from "./FormContext";
import { formSchema } from "./schema";
export default function FormContextProvider({ children, formConfig }) {
  const [validationMode, setValidationMode] = useState("onSubmit");
  const [input, setInput] = useState("");
  const [validateEngine, setValidateEngine] = useState("manual");
  const [values, setValues] = useState(() => {
    const initialValues = {};

    formConfig.fields.forEach((field) => {
      initialValues[field.name] =
        field.type === "checkbox" || field.type === "tags" ? [] : "";
    });

    return initialValues;
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setValues((prev) => {
      let updatedValues;

      if (type === "checkbox") {
        const prevValues = prev[name] || [];

        updatedValues = checked
          ? { ...prev, [name]: [...prevValues, value] }
          : {
              ...prev,
              [name]: prevValues.filter((v) => v !== value),
            };
      } else {
        updatedValues = {
          ...prev,
          [name]: value,
        };
      }

      const field = formConfig.fields.find((f) => f.name === name);

      if (field && validationMode === "onChange") {
        const errorMessage = validateField(
          field,
          updatedValues[name],
          updatedValues,
        );

        setErrors((prevErr) => ({
          ...prevErr,
          [name]: errorMessage,
        }));
      }

      return updatedValues;
    });
  }

  function handleBlur(e) {
    const { name, value } = e.target;

    const field = formConfig.fields.find((f) => f.name === name);

    if (field && validationMode === "onBlur") {
      const errorMessage = validateField(field, value, values);

      setErrors((prev) => ({
        ...prev,
        [name]: errorMessage,
      }));
    }
  }

  function clearForm() {
    const clearedValues = {};

    formConfig.fields.forEach((field) => {
      clearedValues[field.name] =
        field.type === "checkbox" || field.type === "tags" ? [] : "";
    });

    setValues(clearedValues);
    setInput("");
    setErrors({});
  }

  function validateWithZod(values) {
    const result = formSchema.safeParse(values);

    if (result.success) return {};

    const zodErrors = {};

    result.error.issues.forEach((issue) => {
      const field = issue.path[0];
      zodErrors[field] = issue.message;
    });

    return zodErrors;
  }
  function handleSubmit(e) {
    e.preventDefault();

    let newErrors = {};

    if (validateEngine === "manual") {
      formConfig.fields.forEach((field) => {
        const errorMessage = validateField(field, values[field.name], values);

        if (errorMessage) {
          newErrors[field.name] = errorMessage;
        }
      });
    } else if (validateEngine === "zod") {
      newErrors = validateWithZod(values);
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Form submitted successfully!");
      clearForm();
    }
  }

  return (
    <FormContext.Provider
      value={{
        values,
        errors,
        validationMode,
        setValidationMode,
        validateEngine,
        setValidateEngine,
        input,
        setInput,
        handleChange,
        handleBlur,
        handleSubmit,
        clearForm,
        formConfig,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}
