import { Meta, StoryObj } from "@storybook/react";
import {
  MediaDialog,
  MediaDialogContent,
  MediaDialogForm,
  MediaDialogTrigger,
} from "./media-dialog";
import { SubmitHandler, useForm } from "react-hook-form";
import { UploadMediaInput, uploadMediaSchema } from "@chow/shared";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { Form } from "@/components/ui";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

const meta: Meta = {
  title: "Components/Chow/Media/Dialog",
  component: MediaDialog,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => {
      const form = useForm<UploadMediaInput>({
        resolver: valibotResolver(uploadMediaSchema),
        defaultValues: {
          name: "",
          description: "",
        },
      });

      const handleSubmit: SubmitHandler<UploadMediaInput> = (values) =>
        console.log(values);

      return (
        <Story
          args={{
            children: (
              <>
                <MediaDialogTrigger asChild>
                  <Button size="sm">
                    <Upload
                      className="-ms-1 opacity-60"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    Upload
                  </Button>
                </MediaDialogTrigger>

                <MediaDialogContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)}>
                      <MediaDialogForm />
                    </form>
                  </Form>
                </MediaDialogContent>
              </>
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
