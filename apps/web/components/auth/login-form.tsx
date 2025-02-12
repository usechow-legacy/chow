"use client";

import { login } from "@/actions/auth.actions";
import errors from "@/lib/constants/messages";
import { loginSchema } from "@chow/shared";
import { ErrorSonner, Form, LoginCard, LoginCardContent, LoginCardFooter, toast } from "@chow/ui";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const {
    form,
    handleSubmitWithAction,
    action: { isPending },
  } = useHookFormAction(login, valibotResolver(loginSchema), {
    formProps: {
      defaultValues: {
        email: "",
        password: "",
      },
    },
    actionProps: {
      onSuccess: () => {
        router.push("/");
      },
      onError: (data) => {
        toast.custom(
          (t) => <ErrorSonner t={t} message={data.error.serverError?.message || errors.core.errors.generic} />,
          {},
        );
      },
    },
  });

  return (
    <div>
      <LoginCard>
        <Form {...(form as any)}>
          <form onSubmit={handleSubmitWithAction}>
            <LoginCardContent forgotPasswordLink="/auth/forgot-password" />

            <LoginCardFooter isPending={isPending}>
              <div className="mt-4 text-center text-sm text-muted-foreground">
                Don&apos;t have an account?&nbsp;
                <Link href="/auth/signup" className="underline underline-offset-4">
                  Signup
                </Link>
              </div>
            </LoginCardFooter>
          </form>
        </Form>
      </LoginCard>
    </div>
  );
}
