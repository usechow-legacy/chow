"use client";

import { signup } from "@/actions/auth.actions";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { signupSchema } from "@/schemas/auth.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import Link from "next/link";
import { toast } from "sonner";

export default function SignupForm({ email = undefined, code = undefined }: { email?: string; code?: string }) {
  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
  } = useHookFormAction(signup, valibotResolver(signupSchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        code: code || "",
        email: email || "",
        firstname: "",
        lastname: "",
        password: "",
      },
    },
    actionProps: {
      onSuccess: () => {
        toast("Account created successfully", { description: "Check your inbox for the verification link." });
      },
      onError: ({ error }) => {
        if (!error.validationErrors && error.serverError) {
          toast.error("Failed to create account", { description: "An error has occured, please try again later." });
        }
      },
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={handleSubmitWithAction}>
        <CardContent className="space-y-4">
          <FormField
            control={form.control}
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
              control={form.control}
              name="firstname"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John" type="text" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastname"
              render={({ field }) => (
                <FormItem className="w-full">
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
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input disabled={!!email} placeholder="example@example.com" type="email" {...field} />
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
                <FormLabel>Password</FormLabel>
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
            {isExecuting ? <Spinner /> : "Create Account"}
          </Button>

          <p className="text-sm text-dark-gray">
            Already have an account?{" "}
            <Link href="/auth/login" className="underline transition-colors hover:text-white">
              Log In
            </Link>
          </p>
        </CardFooter>
      </form>
    </Form>
  );
}
