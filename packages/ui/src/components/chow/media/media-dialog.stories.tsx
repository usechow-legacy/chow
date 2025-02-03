import { Meta, StoryObj } from "@storybook/react";
import { MediaDialog, MediaDialogForm } from "./media-dialog";
import { SubmitHandler, useForm } from "react-hook-form";
import { CreateMediaInput, createMediaSchema } from "@chow/shared";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { Form } from "@/components/ui";

const meta: Meta = {
  title: "Components/Chow/Media/Dialog",
  component: MediaDialog,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => {
      const form = useForm<CreateMediaInput>({
        resolver: valibotResolver(createMediaSchema),
        defaultValues: {
          name: "",
          description: "",
        },
      });

      const handleSubmit: SubmitHandler<CreateMediaInput> = (values) =>
        console.log(values);

      return (
        <Story
          args={{
            children: (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)}>
                  <MediaDialogForm
                    control={form.control}
                    formState={form.formState}
                  />
                </form>
              </Form>
            ),
          }}
        />
      );
    },
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof MediaDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
