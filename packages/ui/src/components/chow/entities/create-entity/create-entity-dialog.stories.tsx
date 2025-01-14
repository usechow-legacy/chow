import { Meta, StoryObj } from "@storybook/react";
import { CreateEntityDialog } from "./create-entity-dialog";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import * as shared from "@repo/shared";
import * as v from "valibot";

const meta: Meta = {
  title: "Components/Chow/Entities/CreateEntity",
  component: CreateEntityDialog,
  decorators: [
    (Story) => {
      const form = useForm<shared.CreateEntityInput>({
        resolver: valibotResolver(
          v.object({
            logicalName: v.pipe(
              v.string("Name must be a valid string."),
              v.trim(),
              v.nonEmpty("Name cannot be empty."),
              v.minLength(2, "Name must be at least 2 characters long."),
              v.maxLength(50, "Name must be at most 50 characters long."),
            ),
          }),
        ),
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
