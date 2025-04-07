"use client";

import { updatePasswordAction } from "@/actions/auth.actions";
import messages from "@/lib/constants/messages";
import { updatePasswordSchema } from "@chow/shared";
import {
  ErrorSonner,
  Input,
  Label,
  SettingsCard,
  SettingsCardContent,
  SettingsCardFooter,
  SettingsCardHeader,
  SuccessSonner,
  toast,
} from "@chow/ui";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";

export default function Security() {
  const [state, action, isPending] = useActionState(updatePasswordAction, null);

  const { trigger, formState, register } = useForm({
    // Initialize the form with server-side errors
    errors: (state?.errors as any) || {},
    // Make sure to use `onBlur`, `onChange`, or `onTouched` NOT `onSubmit`!
    mode: "onBlur",
    // Initialize the form with server-side values
    values: state?.data || {
      currentPassword: "",
      newPassword: "",
    },
    resolver: valibotResolver(updatePasswordSchema),
  });

  useEffect(() => {
    if (state && state.errors === null) {
      toast.custom((t) => <SuccessSonner t={t} message={messages.admin.password.passwordUpdated} />, {});
    } else if (state?.errors) {
      toast.custom((t) => <ErrorSonner t={t} message={messages.core.errors.generic} />, {});
    }
  }, [state]);

  return (
    <form
      action={(formData) => {
        trigger();
        if (formState.isValid) {
          action(formData);
        }
      }}
      className="flex flex-col gap-8"
    >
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
              <Label className="text-destructive">{formState.errors.currentPassword.message}</Label>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="newPassword">New Password</Label>
            <Input
              defaultValue={(state?.data?.newPassword as string) || ""}
              placeholder="New Password"
              {...register("newPassword")}
            />
            {formState.errors.newPassword ? (
              <Label className="text-destructive">{formState.errors.newPassword.message}</Label>
            ) : null}
          </div>
        </SettingsCardContent>

        <SettingsCardFooter description="Please use 8 characters at minimum." hasAction isPending={isPending} />
      </SettingsCard>
    </form>
  );
}
