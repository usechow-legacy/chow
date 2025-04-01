"use client";

import { forgotPassword } from "@/actions/auth.actions";
import messages from "@/lib/constants/messages";
import { forgotPasswordSchema } from "@chow/shared";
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

export default function ForgotPassword() {
  const {
    form,
    handleSubmitWithAction,
    action: { isPending },
  } = useHookFormAction(forgotPassword, valibotResolver(forgotPasswordSchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        email: "",
      },
    },
    actionProps: {
      onSuccess: () => {
        toast.custom((t) => <SuccessSonner t={t} message={messages.auth.password.emailSent} />, {});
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
    <div className="flex flex-row items-center justify-center w-full h-screen">
      <div>
        <AuthCard
          title="Forgot password"
          description="Please enter your email, we'll send a link to reset your password."
          className="max-w-sm"
        >
          <Form {...(form as any)}>
            <form onSubmit={handleSubmitWithAction} className="flex flex-col gap-4">
              <AuthCardContent>
                <FormField
                  control={form.control as any}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="example@example.com" type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </AuthCardContent>

              <AuthCardFooter label="Send email" isPending={isPending}>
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
      </div>
    </div>
  );
}
