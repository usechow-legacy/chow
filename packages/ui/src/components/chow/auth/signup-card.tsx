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

type SignupCardProps = {
  children: React.ReactNode;
};

export function SignupCard({ children }: SignupCardProps) {
  return (
    <Card className="ui-w-full">
      <CardHeader>
        <CardTitle className="ui-text-2xl">Create your account</CardTitle>
        <CardDescription>
          Enter your details below to create your account
        </CardDescription>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );
}

type SignupCardContentProps = { email?: string; code?: string };

export function SignupCardContent({
  email = undefined,
  code = undefined,
}: SignupCardContentProps) {
  const form = useFormContext();

  return (
    <div className="ui-flex ui-flex-col ui-gap-4">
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
                  if (
                    event.target.value.length > 6 ||
                    !pattern.test(event.target.value)
                  ) {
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

      <div className="ui-flex ui-flex-row ui-max-w-sm ui-space-x-2">
        <FormField
          control={form.control}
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
          control={form.control}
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
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem className="ui-w-full">
            <FormLabel htmlFor={field.name}>Email</FormLabel>

            <FormControl>
              <Input
                disabled={!!email}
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
            <FormLabel htmlFor={field.name}>Password</FormLabel>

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

type SignupCardFooterProps = {
  children: React.ReactNode;
  isPending?: boolean;
};

export function SignupCardFooter({
  children,
  isPending = false,
}: SignupCardFooterProps) {
  return (
    <CardFooter className="ui-flex-col ui-mt-4 !ui-p-0">
      <ButtonWithLoader className="ui-w-full" isPending={isPending}>
        Signup
      </ButtonWithLoader>

      {children}
    </CardFooter>
  );
}
