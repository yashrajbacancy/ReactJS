// const formConfig = {
//   registrationForm: {
//     title: "Registration Form",
//     fields: [
//       {
//         name: "name",
//         label: "Full Name",
//         type: "text",
//         placeholder: "Enter Full Name",
//         required: true,
//         validations: [
//           { type: "required", message: "Name is required" },
//           { type: "minLength", value: 3, message: "Minimum 3 characters required" },
//         ],
//       },
//       {
//         name: "age",
//         label: "Age",
//         type: "number",
//         placeholder: "Enter Age",
//         required: true,
//         validations: [
//           { type: "required", message: "Age is required" },
//           { type: "min", value: 18, message: "Minimum age is 18" },
//           { type: "max", value: 100, message: "Maximum age is 100" },
//         ],
//       },
//       {
//         name: "email",
//         label: "Email",
//         type: "email",
//         placeholder: "Enter Email",
//         required: true,
//         validations: [
//           { type: "required", message: "Email is required" },
//           { type: "pattern", value: /\S+@\S+\.\S+/, message: "Invalid email" },
//         ],
//       },
//       {
//         name: "state",
//         label: "State",
//         type: "select",
//         placeholder: "Select State",
//         required: true,
//         options: ["Maharashtra", "Gujarat", "Rajasthan", "Punjab"],
//         validations: [
//           { type: "required", message: "State is required" },
//         ],
//       },
//       {
//         name: "city",
//         label: "City",
//         type: "select",
//         placeholder: "Select City",
//         dependsOn: "state",
//         options: {
//           Maharashtra: ["Mumbai", "Pune", "Nagpur"],
//           Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
//           Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
//           Punjab: ["Amritsar", "Ludhiana", "Chandigarh"],
//         },
//       },
//       {
//         name: "gender",
//         label: "Gender",
//         type: "radio",
//         required: true,
//         options: [
//           { label: "Male", value: "male" },
//           { label: "Female", value: "female" },
//           { label: "Other", value: "other" },
//         ],
//         validations: [
//           { type: "required", message: "Gender is required" },
//         ],
//       },
//       {
//         name: "skills",
//         label: "Skills",
//         type: "tags",
//         placeholder: "Enter skills",
//         required: true,
//         validations: [
//           { type: "required", message: "At least one skill is required" },
//         ],
//       },
//       {
//         name: "hobbies",
//         label: "Hobbies",
//         type: "checkbox",
//         options: [
//           { label: "Music", value: "music" },
//           { label: "Cricket", value: "cricket" },
//           { label: "Drawing", value: "drawing" },
//           { label: "Tracking", value: "tracking" },
//           { label: "Reading", value: "reading" },
//         ],
//       },
//       {
//         name: "password",
//         label: "Password",
//         type: "password",
//         placeholder: "Enter Password",
//         required: true,
//         validations: [
//           { type: "required", message: "Password is required" },
//           { type: "minLength", value: 6, message: "Minimum 6 characters" },
//         ],
//       },
//       {
//         name: "confirmPassword",
//         label: "Confirm Password",
//         type: "password",
//         placeholder: "Confirm Password",
//         required: true,
//         validations: [
//           { type: "required", message: "Confirm your password" },
//           { type: "match", value: "password", message: "Passwords must match" },
//         ],
//       },
//       {
//         name: "conditions",
//         label: "",
//         type: "checkbox",
//         options: [
//           { label: "I agree to Terms & Conditions", value: "terms" },
//         ],
//         required: true,
//         validations: [
//           { type: "required", message: "You must accept the terms" },
//         ],
//       },
//     ],
//   },
// };

// export default formConfig;

const formConfig = {
  stressTestForm: {
    title: "Production Stress Test Form",
    fields: [
      // ─── Text validations ───
      {
        name: "firstName",
        label: "First Name",
        type: "text",
        placeholder: "Enter first name",
        required: true,
        validations: [
          { type: "required", message: "First name is required" },
          { type: "minLength", value: 2, message: "Minimum 2 characters" },
          { type: "maxLength", value: 50, message: "Maximum 50 characters" },
        ],
      },
      {
        name: "lastName",
        label: "Last Name",
        type: "text",
        placeholder: "Enter last name",
        required: true,
        validations: [
          { type: "required", message: "Last name is required" },
          { type: "minLength", value: 2, message: "Minimum 2 characters" },
        ],
      },
      {
        name: "username",
        label: "Username",
        type: "text",
        placeholder: "Only letters, numbers, underscores",
        required: true,
        validations: [
          { type: "required", message: "Username is required" },
          { type: "minLength", value: 3, message: "Minimum 3 characters" },
          { type: "maxLength", value: 20, message: "Maximum 20 characters" },
          {
            type: "pattern",
            value: /^[a-zA-Z0-9_]+$/,
            message: "Only letters, numbers and underscores allowed",
          },
        ],
      },

      // ─── Number validations ───
      {
        name: "age",
        label: "Age",
        type: "number",
        placeholder: "Enter age",
        required: true,
        validations: [
          { type: "required", message: "Age is required" },
          { type: "min", minValue: 18, message: "Must be at least 18" },
          { type: "max", maxValue: 99, message: "Must be under 99" },
        ],
      },
      {
        name: "experience",
        label: "Years of Experience",
        type: "number",
        placeholder: "Enter years",
        required: true,
        validations: [
          { type: "required", message: "Experience is required" },
          { type: "min", minValue: 0, message: "Cannot be negative" },
          { type: "max", maxValue: 50, message: "Maximum 50 years" },
        ],
      },

      // ─── Email ───
      {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "Enter email",
        required: true,
        validations: [
          { type: "required", message: "Email is required" },
          {
            type: "pattern",
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email format",
          },
        ],
      },
      {
        name: "workEmail",
        label: "Work Email",
        type: "email",
        placeholder: "Enter work email",
        required: true,
        validations: [
          { type: "required", message: "Work email is required" },
          {
            type: "pattern",
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email format",
          },
          // Tests: same pattern different field
        ],
      },

      // ─── Password + confirm match ───
      {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "Enter password",
        required: true,
        validations: [
          { type: "required", message: "Password is required" },
          { type: "minLength", value: 8, message: "Minimum 8 characters" },
          {
            type: "pattern",
            value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/,
            message: "Must include uppercase, number and special character",
          },
        ],
      },
      {
        name: "confirmPassword",
        label: "Confirm Password",
        type: "password",
        placeholder: "Re-enter password",
        required: true,
        validations: [
          { type: "required", message: "Please confirm your password" },
          { type: "match", field: "password", message: "Passwords do not match" },
        ],
      },

      // ─── Select — no dependency ───
      {
        name: "country",
        label: "Country",
        type: "select",
        placeholder: "Select country",
        required: true,
        options: ["India", "USA", "UK", "Canada", "Australia"],
        validations: [{ type: "required", message: "Country is required" }],
      },

      // ─── Select — level 1 dependency ───
      {
        name: "state",
        label: "State",
        type: "select",
        placeholder: "Select state",
        dependsOn: "country",
        options: {
          India:     ["Maharashtra", "Gujarat", "Rajasthan", "Punjab"],
          USA:       ["California", "Texas", "New York", "Florida"],
          UK:        ["England", "Scotland", "Wales"],
          Canada:    ["Ontario", "Quebec", "British Columbia"],
          Australia: ["NSW", "Victoria", "Queensland"],
        },
        validations: [{ type: "required", message: "State is required" }],
      },

      // ─── Select — level 2 dependency (city depends on state) ───
      {
        name: "city",
        label: "City",
        type: "select",
        placeholder: "Select city",
        dependsOn: "state",
        options: {
          Maharashtra:       ["Mumbai", "Pune", "Nagpur"],
          Gujarat:           ["Ahmedabad", "Surat", "Vadodara"],
          California:        ["Los Angeles", "San Francisco", "San Diego"],
          Texas:             ["Houston", "Austin", "Dallas"],
          England:           ["London", "Manchester", "Birmingham"],
          Ontario:           ["Toronto", "Ottawa", "Hamilton"],
          NSW:               ["Sydney", "Newcastle", "Wollongong"],
        },
      },

      // ─── Radio ───
      {
        name: "gender",
        label: "Gender",
        type: "radio",
        required: true,
        options: [
          { label: "Male",            value: "male" },
          { label: "Female",          value: "female" },
          { label: "Non-binary",      value: "non_binary" },
          { label: "Prefer not to say", value: "no_say" },
        ],
        validations: [{ type: "required", message: "Please select a gender" }],
      },
      {
        name: "employmentType",
        label: "Employment Type",
        type: "radio",
        required: true,
        options: [
          { label: "Full-time",  value: "fulltime" },
          { label: "Part-time",  value: "parttime" },
          { label: "Freelance",  value: "freelance" },
          { label: "Internship", value: "internship", disabled: true },
        ],
        validations: [
          { type: "required", message: "Employment type is required" },
        ],
      },

      // ─── Checkbox — multiple selection ───
      {
        name: "techStack",
        label: "Tech Stack",
        type: "checkbox",
        required: true,
        options: [
          { label: "React",      value: "react" },
          { label: "Vue",        value: "vue" },
          { label: "Angular",    value: "angular" },
          { label: "Node.js",    value: "node" },
          { label: "Django",     value: "django" },
          { label: "Laravel",    value: "laravel", disabled: true },
        ],
        validations: [
          { type: "required", message: "Select at least one technology" },
        ],
      },
      {
        name: "availability",
        label: "Available Days",
        type: "checkbox",
        options: [
          { label: "Monday",    value: "mon" },
          { label: "Tuesday",   value: "tue" },
          { label: "Wednesday", value: "wed" },
          { label: "Thursday",  value: "thu" },
          { label: "Friday",    value: "fri" },
          { label: "Saturday",  value: "sat" },
          { label: "Sunday",    value: "sun" },
        ],
      },
// Basic — no restrictions
{
  name: "birthDate",
  label: "Date of Birth",
  type: "date",
  required: true,
  validations: [
    { type: "required", message: "Date of birth is required" },
  ],
},

// With min/max range
{
  name: "appointmentDate",
  label: "Appointment Date",
  type: "date",
  required: true,
  min: new Date().toISOString().split("T")[0],          // today
  max: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
        .toISOString().split("T")[0],
  validations: [
    { type: "required", message: "Appointment date is required" },
    {
      type: "minDate",
      value: new Date().toISOString().split("T")[0],
      message: "Date cannot be in the past",
    },
    {
      type: "maxDate",
      value: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
              .toISOString().split("T")[0],
      message: "Cannot book more than 30 days ahead",
    },
  ],
},

// Past only — e.g. joining date
{
  name: "joiningDate",
  label: "Joining Date",
  type: "date",
  required: true,
  max: new Date().toISOString().split("T")[0],          // today
  validations: [
    { type: "required", message: "Joining date is required" },
    {
      type: "maxDate",
      value: new Date().toISOString().split("T")[0],
      message: "Joining date cannot be in the future",
    },
  ],
},
      // ─── Tags ───
      {
        name: "skills",
        label: "Skills",
        type: "tags",
        placeholder: "Type and press Enter",
        required: true,
        validations: [
          { type: "required", message: "Add at least one skill" },
        ],
      },
      {
        name: "languages",
        label: "Languages Known",
        type: "tags",
        placeholder: "Type and press Enter",
      },

      // ─── Password change block (all three must be consistent) ───
      {
        name: "currentPassword",
        label: "Current Password",
        type: "password",
        placeholder: "Enter current password",
        required: true,
        validations: [
          { type: "required", message: "Current password is required" },
          { type: "minLength", value: 8, message: "Minimum 8 characters" },
        ],
      },
      {
        name: "newPassword",
        label: "New Password",
        type: "password",
        placeholder: "Enter new password",
        required: true,
        validations: [
          { type: "required", message: "New password is required" },
          { type: "minLength", value: 8, message: "Minimum 8 characters" },
          {
            type: "pattern",
            value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/,
            message: "Must include uppercase, number and special character",
          },
        ],
      },
      {
        name: "confirmNewPassword",
        label: "Confirm New Password",
        type: "password",
        placeholder: "Re-enter new password",
        required: true,
        validations: [
          { type: "required", message: "Please confirm new password" },
          {
            type: "match",
            field: "newPassword",
            message: "New passwords do not match",
          },
        ],
      },

      // ─── Agreements — required checkboxes ───
      {
        name: "agreements",
        label: "Agreements",
        type: "checkbox",
        required: true,
        options: [
          { label: "I agree to Terms & Conditions", value: "terms" },
          { label: "I agree to Privacy Policy",     value: "privacy" },
          { label: "I am 18 years or older",        value: "age_verify" },
        ],
        validations: [
          {
            type: "required",
            message: "You must accept all agreements",
          },
        ],
      },
    ],
  },
};

export default formConfig;