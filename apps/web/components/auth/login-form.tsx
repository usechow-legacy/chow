"use client";

import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { login } from "@/actions/auth.actions";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { loginSchema } from "@chow/shared";
import { ErrorSonner, Form, LoginCard, LoginCardContent, toast } from "@chow/ui";
import { useRouter } from "next/navigation";
import errors from "@/lib/constants/errors";

export default function LoginForm() {
  const router = useRouter();
  const { form, handleSubmitWithAction } = useHookFormAction(login, valibotResolver(loginSchema), {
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
        toast.custom((t) => <ErrorSonner t={t} message={data.error.serverError?.message || errors.generic} />, {});
      },
    },
  });

  return (
    <div>
      <LoginCard>
        <Form {...(form as any)}>
          <form onSubmit={handleSubmitWithAction}>
            <LoginCardContent />
          </form>
        </Form>
      </LoginCard>
    </div>
  );
}
