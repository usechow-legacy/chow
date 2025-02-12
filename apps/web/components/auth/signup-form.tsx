"use client";

import { signup } from "@/actions/auth.actions";
import messages from "@/lib/constants/messages";
import errors from "@/lib/constants/messages";
import { signupSchema } from "@chow/shared";
import { ErrorSonner, Form, SignupCard, SignupCardContent, SignupCardFooter, SuccessSonner, toast } from "@chow/ui";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
  email?: string;
  code?: string;
};

export default function SignupForm({ email = undefined, code = undefined }: Props) {
  const router = useRouter();
  const {
    form,
    handleSubmitWithAction,
    action: { isPending },
  } = useHookFormAction(signup, valibotResolver(signupSchema), {
    formProps: {
      defaultValues: {
        code: code || "",
        firstname: "",
        lastname: "",
        email: email || "",
        password: "",
      },
    },
    actionProps: {
      onSuccess: () => {
        toast.custom((t) => <SuccessSonner t={t} message={messages.auth.signup.accountCreated} />, {});
      },
      onError: (data) => {
        if (!data.error.validationErrors) {
          toast.custom(
            (t) => <ErrorSonner t={t} message={data.error.serverError?.message || errors.core.errors.generic} />,
            {},
          );
        }
      },
    },
  });

  return (
    <div>
      <SignupCard>
        <Form {...(form as any)}>
          <form onSubmit={handleSubmitWithAction}>
            <SignupCardContent email={email} code={code} />

            <SignupCardFooter isPending={isPending}>
              <div className="mt-4 text-center text-sm text-muted-foreground">
                Already have an account?&nbsp;
                <Link href="/auth/login" className="underline underline-offset-4">
                  Login
                </Link>
              </div>
            </SignupCardFooter>
          </form>
        </Form>
      </SignupCard>
    </div>
  );
}
