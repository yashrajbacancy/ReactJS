const validators = {
  required: (value, rule) => {
    if (Array.isArray(value)) return value.length > 0 || rule.message;
    return (value !== "" && value !== null && value !== undefined) || rule.message;
  },

  minLength: (value, rule) =>
    String(value).length >= rule.value || rule.message,

  maxLength: (value, rule) =>
    String(value).length <= rule.value || rule.message,

  min: (value, rule) =>
    Number(value) >= rule.minValue || rule.message,

  max: (value, rule) =>
    Number(value) <= rule.maxValue || rule.message,

  pattern: (value, rule) =>
    new RegExp(rule.value).test(value) || rule.message,

  match: (value, rule, allValues) =>
    value === allValues[rule.field] || rule.message,
  
  minDate: (value, rule) =>
    !value || value >= rule.value || rule.message,

  maxDate: (value, rule) =>
    !value || value <= rule.value || rule.message,
};

function validateField(field, value, allValues = {}) {
  if (!field.validations) return "";

  for (const rule of field.validations) {
    const validator = validators[rule.type];

    if (!validator) {
      console.warn(`validateField: unknown rule type "${rule.type}"`);
      continue;
    }

    const result = validator(value, rule, allValues);

    if (result !== true) return result;
  }

  return "";
}

export default validateField;