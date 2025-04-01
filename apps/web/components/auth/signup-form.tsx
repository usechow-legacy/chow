"use client";

import { signup } from "@/actions/auth.actions";
import messages from "@/lib/constants/messages";
import { signupSchema } from "@chow/shared";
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
import Link from "next/link";

type Props = {
  email?: string;
  code?: string;
};

export default function SignupForm({ email = undefined, code = undefined }: Props) {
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
            (t) => <ErrorSonner t={t} message={data.error.serverError?.message || messages.core.errors.generic} />,
            {},
          );
        }
      },
    },
  });

  return (
    <div>
      <AuthCard
        title="Create your account"
        description="Enter your details below to create your account"
        className="max-w-md"
      >
        <Form {...(form as any)}>
          <form onSubmit={handleSubmitWithAction} className="flex flex-col gap-4">
            <AuthCardContent>
              <FormField
                control={form.control as any}
                name="code"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel>Invite Code</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="000000"
                        type="text"
                        disabled={!!code}
                        {...field}
                        onChange={(event) => {
                          const pattern = new RegExp("^[0-9]*$");
                          if (event.target.value.length > 6 || !pattern.test(event.target.value)) {
                            return;
                          }

                          form.setValue("code", event.target.value);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-row space-x-2">
                <FormField
                  control={form.control as any}
                  name="firstname"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John" type="text" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control as any}
                  name="lastname"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Doe" type="text" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control as any}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={field.name}>Email</FormLabel>

                    <FormControl>
                      <Input disabled={!!email} type="email" placeholder="example@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control as any}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={field.name}>Password</FormLabel>

                    <FormControl>
                      <Input placeholder="Enter password..." type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </AuthCardContent>

            <AuthCardFooter label="Signup" isPending={isPending}>
              <AuthCardFooterLink label="Already have an account?">
                <Link href="/auth/login">Login</Link>
              </AuthCardFooterLink>
            </AuthCardFooter>
          </form>
        </Form>
      </AuthCard>
    </div>
  );
}
