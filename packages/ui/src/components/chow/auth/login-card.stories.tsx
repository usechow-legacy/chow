import { Meta, StoryObj } from "@storybook/react";
import { LoginCard, LoginCardContent } from "./login-card";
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
                  <LoginCardContent />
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
