"use client";

import { resetPassword } from "@/actions/auth.actions";
import messages from "@/lib/constants/messages";
import { resetPasswordSchema } from "@chow/shared";
import {
  AuthCard,
  AuthCardContent,
  AuthCardFooter,
  AuthCardFooterLink,
  ErrorSonner,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  SuccessSonner,
  toast,
} from "@chow/ui";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

type Props = {
  code: string;
};

export default function ResetPasswordForm({ code }: Props) {
  const router = useRouter();
  const {
    form,
    handleSubmitWithAction,
    action: { isPending },
  } = useHookFormAction(resetPassword.bind(null, code || ""), valibotResolver(resetPasswordSchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        password: "",
        passwordConfirmation: "",
      },
    },
    actionProps: {
      onSuccess: () => {
        toast.custom((t) => <SuccessSonner t={t} message={messages.auth.password.passwordChanged} />, {});
        router.push("/auth/login");
      },
      onError: (data) => {
        if (!data.error.validationErrors) {
          toast.custom(
            (t) => <ErrorSonner t={t} message={data.error.serverError?.message || messages.core.errors.generic} />,
            {},
          );
        }
      },
    },
  });

  return (
    <AuthCard title="Reset password" description="Reset your account password" className="max-w-md">
      <Form {...(form as any)}>
        <form onSubmit={handleSubmitWithAction}>
          <AuthCardContent>
            <FormField
              control={form.control as any}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input placeholder="password" type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control as any}
              name="passwordConfirmation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm password</FormLabel>
                  <FormControl>
                    <Input placeholder="password" type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </AuthCardContent>

          <AuthCardFooter label="Update password" isPending={isPending}>
            <AuthCardFooterLink>
              <Link href="/auth/login" className="inline-flex items-center gap-2">
                <ArrowLeft size={16} />
                <span>Back to login</span>
              </Link>
            </AuthCardFooterLink>
          </AuthCardFooter>
        </form>
      </Form>
    </AuthCard>
  );
}
