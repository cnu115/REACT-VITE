import z from "zod";

export const loginSchema = z.object({
    email: z.email("Invalid email"),
    password: z.string().min(6, "Minimum 6 chars")
})

export const registerSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string(),
  age: z.number(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// ✅ Derive the type FROM the schema — don't write it manually
export type RegistrationForm = z.infer<typeof registerSchema>;