const formConfig = {
  registrationForm: {
    title: "Registration Form",
    fields: [
      {
        name: "name",
        label: "Full Name",
        type: "text",
        placeholder: "Enter FullName",
        validations: [
          { type: "required", message: "Name Must be Required" },
          {
            type: "minLength",
            value: 3,
            message: "Minimum 3 characters required",
          },
        ],
      },
      {
        name: "age",
        label: "Age",
        type: "number",
        placeholder: "Enter Age",
        validations: [
          { type: "required", message: "Age is required" },
          { type: "min", minValue: 18,  message: "Age must be between 18 and 100" },
          {type : "max", maxValue: 100, message: "Age must be between 18 and 100"}
        ],
      },
      {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "Enter Email",
        validations: [
          { type: "required", message: "Email is required" },
          {
            type: "pattern",
            value: /\S+@\S+\.\S+/,
            message: "Invalid email format",
          },
        ],
      },
      {
        name: "state",
        label: "State",
        type: "select",
        options: ["Maharashtra", "Gujarat", "Rajasthan", "Punjab"],
        placeholder: "Select State",
        validations: [{ type: "required", message: "State is required" }],
      },
      {
        name: "city",
        label: "City",
        type: "select",
        dependsOn: "state",
        options: {
          Maharashtra: ["Mumbai", "Pune", "Nagpur"],
          Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
          Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
          Punjab: ["Amritsar", "Ludhiana", "Chandigarh"],
        },
        placeholder: "Select City",
      },
      {
        name: "gender",
        label: "Gender",
        type: "radio",
        options: ["Male", "Female", "Other"],
        placeholder: "Select Gender",
        validations: [{ type: "required", message: "Select Gender" }],
      },
      {
      name: "skills",
      label: "Skills",
      type: "tags",
      placeholder: "Press Enter to add skill"
    },
      {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "Enter Password",
        validations: [
          { type: "required", message: "Password required" },
          {
            type: "minLength",
            value: 6,
            message: "Password must be 6 characters",
          },
        ],
      },
      {
        name: "confirmPassword",
        label: "Confirm Password",
        type: "password",
        placeholder: "Confirm Password",
        validations: [
          { type: "match", field: "password", message: "Passwords must match" },
        ],
      },
      {
        name: "hobbies",
        label: "Hobbies",
        type: "checkbox",
        options: ["Reading", "Traveling", "Cooking", "Sports"],
        placeholder: "Select Hobbies",
      },
      {
        name: "conditions",
        label: "",
        type: "checkbox",
        options: ["I accept the terms and conditions"],
        validations: [
          {
            type: "required",
            message: "You must accept the terms and conditions",
          },
        ],
      },
    ],
  },
};
export default formConfig;
