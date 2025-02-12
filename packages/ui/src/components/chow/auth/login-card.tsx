import {
  ButtonWithLoader,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui";
import { Input } from "@/components/ui/input";
import { useFormContext } from "react-hook-form";

type LoginCardProps = {
  children: React.ReactNode;
};

export function LoginCard({ children }: LoginCardProps) {
  return (
    <Card className="ui-w-full">
      <CardHeader>
        <CardTitle className="ui-text-2xl">Login</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );
}

type LoginCardContentProps = {
  forgotPasswordLink: string;
};

export function LoginCardContent({
  forgotPasswordLink,
}: LoginCardContentProps) {
  const form = useFormContext();

  return (
    <div className="ui-flex ui-flex-col ui-gap-4">
      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem className="ui-w-full">
            <FormLabel htmlFor={field.name}>Email</FormLabel>

            <FormControl>
              <Input
                type="email"
                placeholder="example@example.com"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="password"
        render={({ field }) => (
          <FormItem className="ui-w-full">
            <div className="ui-flex ui-items-center">
              <FormLabel htmlFor={field.name}>Password</FormLabel>

              <a
                href={forgotPasswordLink}
                className="ui-ml-auto ui-inline-block ui-text-sm ui-underline-offset-4 ui-text-muted-foreground hover:ui-underline"
              >
                Forgot your password?
              </a>
            </div>

            <FormControl>
              <Input
                placeholder="Enter password..."
                type="password"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

type LoginCardFooterProps = {
  children: React.ReactNode;
  isPending?: boolean;
};

export function LoginCardFooter({
  children,
  isPending = false,
}: LoginCardFooterProps) {
  return (
    <CardFooter className="ui-flex-col ui-mt-4 !ui-p-0">
      <ButtonWithLoader className="ui-w-full" isPending={isPending}>
        Login
      </ButtonWithLoader>

      {children}
    </CardFooter>
  );
}
