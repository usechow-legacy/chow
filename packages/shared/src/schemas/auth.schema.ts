import * as v from "valibot";

const EmailSchema = v.pipe(
  v.string("Email must be a valid email address."),
  v.trim(),
  v.email("Email must be a valid email address"),
  v.maxLength(256, "Email must be at most 256 characters long."),
);

const PasswordSchema = v.pipe(
  v.string("Password must be a valid string."),
  v.trim(),
  v.minLength(6, "Password must be at least 6 characters long."),
  v.maxLength(50, "Password must be at most 50 characters long."),
  // v.regex(
  //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
  //   "Password must contain at least 6 characters, including at least one uppercase letter, one lowercase letter, one number, and one special character."
  // )
);

export const loginSchema = v.object({
  email: EmailSchema,
  password: PasswordSchema,
});
export type LoginInput = v.InferInput<typeof loginSchema>;
