import { Meta, StoryObj } from "@storybook/react";
import { LoginInput, loginSchema } from "@chow/shared";
import { SubmitHandler, useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { Form } from "@/components/ui";
import { SignupCard, SignupCardContent, SignupCardFooter } from "./signup-card";

const meta: Meta = {
  title: "Components/Chow/Auth/SignupCard",
  component: SignupCard,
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
                  <SignupCardContent />
                  <SignupCardFooter>
                    <div className="ui-mt-4 ui-text-center ui-text-sm ui-text-muted-foreground">
                      Don&apos;t have an account?&nbsp;
                      <a
                        href="#"
                        className="ui-underline ui-underline-offset-4"
                      >
                        Sign up
                      </a>
                    </div>
                  </SignupCardFooter>
                </form>
              </Form>
            ),
          }}
        />
      );
    },
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof SignupCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
