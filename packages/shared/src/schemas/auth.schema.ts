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

const InviteCodeSchema = v.pipe(
  v.string("Enter a valid invite code."),
  v.length(6, "Invite code must be exactly 6 digits."),
);

const FirstNameSchema = v.pipe(
  v.string("First name must be a valid string."),
  v.minLength(2, "First name must be at least 2 characters long."),
);

const LastNameSchema = v.pipe(
  v.string("Last name must be a valid string."),
  v.minLength(2, "Last name must be at least 2 characters long."),
);

export const loginSchema = v.object({
  email: EmailSchema,
  password: PasswordSchema,
});
export type LoginInput = v.InferInput<typeof loginSchema>;

export const signupSchema = v.object({
  code: InviteCodeSchema,
  email: EmailSchema,
  firstname: FirstNameSchema,
  lastname: LastNameSchema,
  password: PasswordSchema,
});
export type SignupInput = v.InferInput<typeof signupSchema>;

export const sendVerificationEmailSchema = v.object({
  email: EmailSchema,
});
export type SendVerificationEmailInput = v.InferInput<
  typeof sendVerificationEmailSchema
>;

export const verifyEmailSchema = v.object({
  code: v.pipe(v.string(), v.trim(), v.nonEmpty(), v.uuid()),
  email: EmailSchema,
});
export type VerifyEmailInput = v.InferInput<typeof verifyEmailSchema>;

export const forgotPasswordSchema = v.object({
  email: EmailSchema,
});
export type ForgotPasswordInput = v.InferInput<typeof forgotPasswordSchema>;

export const resetPasswordSchema = v.pipe(
  v.object({
    password: PasswordSchema,
    passwordConfirmation: PasswordSchema,
  }),
  v.forward(
    v.partialCheck(
      [["password"], ["passwordConfirmation"]],
      (input) => input.password === input.passwordConfirmation,
      "Password and confirmation must match.",
    ),
    ["passwordConfirmation"],
  ),
);
export type ResetPasswordInput = v.InferInput<typeof resetPasswordSchema>;
