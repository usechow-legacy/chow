"use client";

import { updatePassword } from "@/actions/auth.actions";
import { Input, Label, SettingsCard, SettingsCardContent, SettingsCardFooter, SettingsCardHeader } from "@chow/ui";
import { useActionState } from "react";
import { useForm } from "react-hook-form";

export default function Security() {
  const [state, action, isPending] = useActionState(updatePassword, null);

  const { formState, register } = useForm({
    // Initialize the form with server-side errors
    errors: (state?.errors as any) || {},
    // Make sure to use `onBlur`, `onChange`, or `onTouched` NOT `onSubmit`!
    mode: "onBlur",
    // Initialize the form with server-side values
    values: state?.data || {},
  });

  return (
    <form action={action} className="flex flex-col gap-8">
      <SettingsCard>
        <SettingsCardHeader title="Change Password" description="Enter your current password and a new password." />

        <SettingsCardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="currentPassword">Current Password</Label>
            <Input
              defaultValue={(state?.data?.currentPassword as string) || ""}
              placeholder="Current Password"
              {...register("currentPassword")}
            />
            {formState.errors.currentPassword ? (
              <Label className="text-destructive">{formState.errors.currentPassword}</Label>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="newPassword">New Password</Label>
            <Input
              defaultValue={(state?.data?.newPassword as string) || ""}
              placeholder="New Password"
              {...register("newPassword")}
            />
          </div>
        </SettingsCardContent>

        <SettingsCardFooter description="Please use 8 characters at minimum." hasAction isPending={isPending} />
      </SettingsCard>
    </form>
  );
}
