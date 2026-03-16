import { z } from "zod";

export const formSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name Must be Required")
      .min(3, "Minimum 3 characters required"),

    age: z.coerce
      .number()
      .min(18, "Age must be between 18 and 100")
      .max(100, "Age must be between 18 and 100"),

    email: z.string().min(1, "Email is required").email("Invalid email format"),

    state: z.string().min(1, "State is required"),

    city: z.string().optional(),

    gender: z.string().min(1, "Select Gender"),

    skills: z.array(z.string()).optional(),

    password: z
      .string()
      .min(1, "Password required")
      .min(6, "Password must be 6 characters"),

    confirmPassword: z.string(),

    hobbies: z.array(z.string()).optional(),

    conditions: z
      .array(z.string())
      .min(1, "You must accept the terms and conditions"),
  })

  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });
