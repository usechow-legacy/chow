import { Meta, StoryObj } from "@storybook/react";
import { CreateEntityDialog } from "./create-entity-dialog";
import { Form, useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { CreateEntityInput, createEntitySchema } from "@chow/shared";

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
          description: undefined,
          section: undefined,
        },
      });

      function onSubmit(values: CreateEntityInput) {
        console.log(values);
      }

      return (
        <Form {...form}>
          <Story args={{ children: <p>Create Entity</p>, form, onSubmit }} />
        </Form>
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
