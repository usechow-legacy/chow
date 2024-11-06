"use client";

import { sendVerificationEmail, verifyEmail } from "@/actions/auth.actions";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { verifyEmailSchema } from "@/schemas/auth.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { useAction } from "next-safe-action/hooks";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function VerifyEmailForm({ email, code }: { email: string; code: string }) {
  const router = useRouter();

  const verifyEmailAction = useHookFormAction(verifyEmail, valibotResolver(verifyEmailSchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        email: email || "",
        code: code || "",
      },
    },
    actionProps: {
      onSuccess: () => {
        toast("Email verified", { description: "You can now log in with your email address." });
        router.push("/");
      },
      onError: () => {
        toast("Failed to verify email", {
          description: "The verification code is incorrect or expired. Please try again.",
        });
      },
    },
  });

  const sendVerificationEmailAction = useAction(sendVerificationEmail, {
    onSuccess: () => {
      toast("Verification email sent!", { description: "Check your inbox for the verification link." });
    },
    onError: () => {
      toast("Failed to send verification email", {
        description: "An error occurred, please try again later.",
      });
    },
  });

  const formEmail = verifyEmailAction.form.watch("email");

  return (
    <Form {...verifyEmailAction.form}>
      <form onSubmit={verifyEmailAction.handleSubmitWithAction}>
        <CardContent className="space-y-4">
          <FormField
            control={verifyEmailAction.form.control}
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
            control={verifyEmailAction.form.control}
            name="code"
            render={({ field }) => (
              <FormItem className="">
                <FormLabel>Verification Code</FormLabel>
                <FormControl>
                  <Input
                    placeholder="000000"
                    type="text"
                    {...field}
                    onChange={(event) => {
                      verifyEmailAction.form.setValue("code", event.target.value);
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </CardContent>

        <CardFooter className="flex flex-col space-y-4">
          <Button
            className="flex flex-row items-center justify-center w-full"
            type="submit"
            disabled={verifyEmailAction.action.isExecuting}
          >
            {verifyEmailAction.action.isExecuting ? <Spinner /> : "Verify Email"}
          </Button>

          <span className="text-sm text-dark-gray">
            Need a new code?{" "}
            <p
              onClick={() => sendVerificationEmailAction.execute({ email: formEmail })}
              className="inline underline transition-colors cursor-pointer hover:text-white"
            >
              Resend email
            </p>
          </span>
        </CardFooter>
      </form>
    </Form>
  );
}
