function validateField(field, value, values) {
  if (!field.validations) return "";

  for (const rule of field.validations) {
    if (rule.type === "required") {
      if (!value || value.length === 0) {
        return rule.message || "This field is required";
      }
    }

    if (rule.type === "minLength") {
      if (value.length < rule.value) {
        return rule.message || `Minimum length ${rule.value}`;
      }
    }

    if (rule.type === "match") {
      if (value !== values[rule.field]) {
        return rule.message || "Fields do not match";
      }
    }

    if (rule.type === "min") {
      if (Number(value) < rule.minValue) {
        return rule.message || `Minimum value ${rule.minValue}`;
      }
    }
    if (rule.type === "max") {
      if (Number(value) > rule.maxValue) {
        return rule.message || `Maximum value ${rule.maxValue}`;
      }
    }

    if (rule.type === "pattern") {
      if (!rule.value.test(value)) {
        return rule.message || "Invalid format";
      }
    }
  }

  return "";
}

export default validateField;
