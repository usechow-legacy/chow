"use client";

import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { login } from "@/actions/auth.actions";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { loginSchema } from "@chow/shared";
import { Form, LoginCard, LoginCardContent } from "@chow/ui";

export default function LoginForm() {
  const { form, handleSubmitWithAction } = useHookFormAction(login, valibotResolver(loginSchema), {
    formProps: {
      defaultValues: {
        email: "",
        password: "",
      },
    },
    actionProps: {},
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
