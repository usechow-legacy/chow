"use client";

import { resetPassword } from "@/actions/auth.actions";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { resetPasswordSchema } from "@/schemas/auth.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { ArrowLeftIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { toast } from "sonner";

export default function ResetPasswordForm({ code }: { code?: string }) {
  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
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
        toast("Password updated", { description: "You can now log in with your new password." });
      },
      onError: () => {
        toast("Failed to reset password", {
          description: "There was an error resetting your password. Your link may have expired or been used already.",
        });
      },
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={handleSubmitWithAction}>
        <CardContent className="space-y-4">
          <FormField
            control={form.control}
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
            control={form.control}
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
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <Button className="flex flex-row items-center justify-center w-full" type="submit" disabled={isExecuting}>
            {isExecuting ? <Spinner /> : "Reset Password"}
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
  );
}
