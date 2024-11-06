import * as v from "valibot";

const EmailSchema = v.pipe(
  v.string("Email must be a valid email address."),
  v.trim(),
  v.email("Email must be a valid email address"),
);

export const inviteAdminSchema = v.object({
  email: EmailSchema,
});

export const accpetInviteSchema = v.object({
  token: v.pipe(v.string("The token must be a valid string."), v.trim(), v.uuid("The token must be a valid UUID")),
});
