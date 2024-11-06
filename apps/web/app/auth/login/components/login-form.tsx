"use client";

import { login, sendVerificationEmail } from "@/actions/auth.actions";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Errors } from "@/lib/enums/errors.enum";
import { loginSchema } from "@/schemas/auth.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LoginForm() {
  const router = useRouter();

  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
  } = useHookFormAction(login, valibotResolver(loginSchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        email: "",
        password: "",
      },
    },
    actionProps: {
      onSuccess: ({ data, input }) => {
        if (data && !data.success) {
          if (data.message === Errors.WRONG_CREDENTIALS) {
            form.setError("password", { message: "Email or password is incorrect." });
          }

          if (data.message === Errors.ACCOUNT_NOT_VERIFIED) {
            toast("Account not verified", {
              description: "Plaease verify your email before loggin in, check your inbox for the verification link.",
            });
            sendVerificationEmail({ email: input.email });
          }
        }

        router.push("/");
      },
      onError: () => {
        toast("Error occurred", { description: "An error has occured, try again later." });
      },
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={handleSubmitWithAction}>
        <CardContent className="space-y-4">
          <FormField
            control={form.control}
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

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <div className="flex flex-row justify-between items-center w-full">
                  <FormLabel>Password</FormLabel>
                  <Link
                    href="/auth/forgot-password"
                    className="text-xs underline transition-colors text-dark-gray hover:text-black"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <FormControl>
                  <Input placeholder="password" type="password" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          {form?.formState?.errors?.root?.message && <FormMessage>{form.formState.errors.root?.message}</FormMessage>}
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <Button className="flex flex-row items-center justify-center w-full" type="submit" disabled={isExecuting}>
            {isExecuting ? <Spinner /> : "Log In"}
          </Button>

          <p className="text-sm text-dark-gray">
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="underline transition-colors hover:text-white">
              Sign Up
            </Link>
          </p>
        </CardFooter>
      </form>
    </Form>
  );
}
