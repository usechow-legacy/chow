"use client";

import { forgotPassword } from "@/actions/auth.actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { forgotPasswordSchema } from "@/schemas/auth.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { ArrowLeftIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { toast } from "sonner";

export default function ForgotPassword() {
  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
  } = useHookFormAction(forgotPassword, valibotResolver(forgotPasswordSchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        email: "",
      },
    },
    actionProps: {
      onSuccess: () => {
        toast("Email sent!", { description: "Check your inbox for the password reset link." });
      },
      onError: () => {
        toast("Failed to send email", {
          description: "An error occurred, please try again later.",
        });
      },
    },
  });

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen">
      <Card className="w-full max-w-md p-2">
        <CardHeader>
          <CardTitle className="text-2xl font-medium">Forgot password</CardTitle>
          <CardDescription>Please enter your email, we&apos;ll send a link to reset your password.</CardDescription>
        </CardHeader>

        <Form {...form}>
          <form onSubmit={handleSubmitWithAction}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="example@example.com" type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button className="flex flex-row items-center justify-center w-full" type="submit" disabled={isExecuting}>
                {isExecuting ? <Spinner /> : "Send Email"}
              </Button>
              <Link
                href="/auth/login"
                className="text-sm text-dark-gray transition-colors hover:text-white space-x-2 flex items-center"
              >
                <ArrowLeftIcon className="inline" />
                <span>Back to login</span>
              </Link>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
