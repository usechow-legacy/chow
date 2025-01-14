import { Meta, StoryObj } from "@storybook/react";
import { CreateEntityDialog } from "./create-entity-dialog";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { CreateEntityInput, createEntitySchema } from "@repo/shared";

const meta: Meta = {
  title: "Components/Chow/Entities/CreateEntity",
  component: CreateEntityDialog,
  decorators: [
    (Story) => {
      const form = useForm<CreateEntityInput>({
        resolver: valibotResolver(createEntitySchema),
        defaultValues: {
          logicalName: "",
          physicalName: "",
          description: "",
          section: 0,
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
