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
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function UpdatePassword() {
  const [isCurrentPasswordVisible, setCurrentPasswordVisibility] = useState<boolean>(false);
  const [isNewPasswordVisible, setNewPasswordVisibility] = useState<boolean>(false);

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
          <div className="*:not-first:mt-2">
            <Label htmlFor="currentPassword">Current Password</Label>

            <div className="relative">
              <Input
                className="pe-9"
                placeholder="Current Password"
                type={isCurrentPasswordVisible ? "text" : "password"}
                {...register("currentPassword")}
              />

              <button
                className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                type="button"
                onClick={() => setCurrentPasswordVisibility((prevState) => !prevState)}
                aria-label={isCurrentPasswordVisible ? "Hide password" : "Show password"}
                aria-pressed={isCurrentPasswordVisible}
                aria-controls="password"
              >
                {isCurrentPasswordVisible ? (
                  <EyeOffIcon size={16} aria-hidden="true" />
                ) : (
                  <EyeIcon size={16} aria-hidden="true" />
                )}
              </button>
            </div>

            {formState.errors.currentPassword ? (
              <Label className="text-destructive">{formState.errors.currentPassword.message}</Label>
            ) : null}
          </div>

          <div className="*:not-first:mt-2">
            <Label htmlFor="newPasword">New Password</Label>

            <div className="relative">
              <Input
                className="pe-9"
                placeholder="New Password"
                type={isNewPasswordVisible ? "text" : "password"}
                {...register("newPassword")}
              />

              <button
                className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                type="button"
                onClick={() => setNewPasswordVisibility((prevState) => !prevState)}
                aria-label={isNewPasswordVisible ? "Hide password" : "Show password"}
                aria-pressed={isNewPasswordVisible}
                aria-controls="password"
              >
                {isNewPasswordVisible ? (
                  <EyeOffIcon size={16} aria-hidden="true" />
                ) : (
                  <EyeIcon size={16} aria-hidden="true" />
                )}
              </button>
            </div>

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
