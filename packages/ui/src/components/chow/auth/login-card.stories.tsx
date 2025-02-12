import { Meta, StoryObj } from "@storybook/react";
import { LoginCard, LoginCardContent, LoginCardFooter } from "./login-card";
import { LoginInput, loginSchema } from "@chow/shared";
import { SubmitHandler, useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { Form } from "@/components/ui";

const meta: Meta = {
  title: "Components/Chow/Auth/LoginCard",
  component: LoginCard,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => {
      const form = useForm<LoginInput>({
        resolver: valibotResolver(loginSchema),
        defaultValues: {
          email: "",
          password: "",
        },
      });

      const handleSubmit: SubmitHandler<LoginInput> = (values) =>
        console.log(values);

      return (
        <Story
          args={{
            children: (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)}>
                  <LoginCardContent forgotPasswordLink="#" />
                  <LoginCardFooter>
                    <div className="ui-mt-4 ui-text-center ui-text-sm ui-text-muted-foreground">
                      Don&apos;t have an account?&nbsp;
                      <a
                        href="#"
                        className="ui-underline ui-underline-offset-4"
                      >
                        Sign up
                      </a>
                    </div>
                  </LoginCardFooter>
                </form>
              </Form>
            ),
          }}
        />
      );
    },
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof LoginCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
