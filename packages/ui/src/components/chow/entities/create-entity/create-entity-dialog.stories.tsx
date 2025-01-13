import { Meta, StoryObj } from "@storybook/react";
import { z } from "zod";
import { CreateEntityDialog } from "./create-entity-dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  logicalName: z.string().min(2).max(50),
  physicalName: z.string().min(2).max(50),
  description: z.string().min(2).max(50),
  section: z.string().min(2).max(50),
});

const meta: Meta = {
  title: "Components/Chow/Entities/CreateEntity",
  component: CreateEntityDialog,
  decorators: [
    (Story) => {
      const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
          logicalName: "",
          physicalName: "",
          description: "",
          section: "",
        },
      });

      function onSubmit(values: unknown) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(values);
      }

      return (
        <Story args={{ children: <p>Create Entity</p>, form, onSubmit }} />
      );
    },
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof CreateEntityDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
