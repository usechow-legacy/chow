import {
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
import { Button } from "@/components/ui/button";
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

      {/* <LoginForm /> */}
      {children}
    </Card>
  );
}

export function LoginCardContent() {
  const form = useFormContext();

  return (
    <div>
      <CardContent className="ui-flex ui-flex-col ui-gap-4 ui-w-full">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="ui-w-full">
              <FormLabel htmlFor={field.name}>Email</FormLabel>

              <FormControl>
                <Input placeholder="example@example.com" {...field} />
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
                  href="#"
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
      </CardContent>
      <CardFooter className="ui-flex-col">
        <Button className="ui-w-full" type="submit">
          Login
        </Button>

        <div className="ui-mt-4 ui-text-center ui-text-sm ui-text-muted-foreground">
          Don&apos;t have an account?&nbsp;
          <a href="#" className="ui-underline ui-underline-offset-4">
            Sign up
          </a>
        </div>
      </CardFooter>
    </div>
  );
}
