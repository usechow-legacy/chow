"use client";

import { login } from "@/actions/auth.actions";
import messages from "@/lib/constants/messages";
import { loginSchema } from "@chow/shared";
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
  toast,
} from "@chow/ui";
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
          (t) => <ErrorSonner t={t} message={data.error.serverError?.message || messages.core.errors.generic} />,
          {},
        );
      },
    },
  });

  return (
    <div>
      <AuthCard title="Login" description="Enter your email below to login to your account" className="max-w-md">
        <Form {...form}>
          <form onSubmit={handleSubmitWithAction}>
            <AuthCardContent>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={field.name}>Email</FormLabel>

                    <FormControl>
                      <Input type="email" placeholder="example@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center">
                      <FormLabel htmlFor={field.name}>Password</FormLabel>

                      <Link
                        href="/auth/forgot-password"
                        className="ml-auto inline-block text-sm underline-offset-4 text-muted-foreground hover:underline"
                      >
                        Forgot your password?
                      </Link>
                    </div>

                    <FormControl>
                      <Input placeholder="Enter password..." type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </AuthCardContent>

            <AuthCardFooter label="Signup" isPending={isPending}>
              <AuthCardFooterLink label="Don't have an account?">
                <Link href="/auth/signup">Signup</Link>
              </AuthCardFooterLink>
            </AuthCardFooter>
          </form>
        </Form>
      </AuthCard>
    </div>
  );
}
