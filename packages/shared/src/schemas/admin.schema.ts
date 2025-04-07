import * as v from "valibot";

export const updatePasswordSchema = v.object({
  currentPassword: v.pipe(
    v.string("Current password must be a valid string."),
    v.trim(),
    v.minLength(6, "Current password must be at least 6 characters long."),
    v.maxLength(50, "Current password must be at most 50 characters long."),
  ),
  newPassword: v.pipe(
    v.string("New password must be a valid string."),
    v.trim(),
    v.minLength(6, "New password must be at least 6 characters long."),
    v.maxLength(50, "New password must be at most 50 characters long."),
  ),
});
export type UpdatePasswordInput = v.InferInput<typeof updatePasswordSchema>;
