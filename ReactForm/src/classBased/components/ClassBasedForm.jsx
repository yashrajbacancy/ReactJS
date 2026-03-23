import React from "react";
import formConfig from "../../Form/formConfig";
class ClassBasedForm extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      values: this.initializeValues(),
      errors: {},
    };
  }
  handleChange = (e) => {
    const { name, value } = e.target;

    this.setState((prev) => ({
      values: {
        ...prev.values,
        [name]: value,
      },
    }));
  };

  initializeValues = () => {
    const values = {};

    formConfig.registrationForm.fields.forEach((field) => {
      values[field.name] =
        field.type === "checkbox" || field.type === "tags" ? [] : "";
    });
    return values;
  };

  renderField = (field, value, onChange) => {
    let resolvedOptions = options;

    if (type === "select" && dependsOn) {
      const parentValue = this.state.values[dependsOn];
      resolvedOptions = options?.[parentValue] || [];
    }
    switch (field.type) {
      case "text":
      case "email":
      case "password":
        return (
          <input
            type={field.type}
            name={field.name}
            value={value}
            onChange={onChange}
          />
        );

      case "number":
        return (
          <input
            type="number"
            name={field.name}
            value={value}
            onChange={onChange}
          />
        );

      case "select":
        return (
          <select name={field.name} value={value} onChange={onChange}>
            <option value="">Select {field.label}</option>
            {field.resolvedOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
    }
  };

  render() {
    return (
      <>
        <h2>Registration Form</h2>

        {formConfig.registrationForm.fields.map((field) => {
          return (
            <div key={field.name}>
              <label>{field.label}</label>
              {this.renderField(
                field,
                this.state.values[field.name],
                this.handleChange,
              )}
            </div>
          );
        })}
      </>
    );
  }
}
export default ClassBasedForm;
