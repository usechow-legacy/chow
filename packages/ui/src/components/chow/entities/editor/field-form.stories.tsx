import type { Meta, StoryObj } from "@storybook/react";
import { FieldDialog, FieldForm } from "./field-form";
import { SubmitHandler, useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { CreateFieldInput, createFieldSchema } from "@chow/shared";
import { Button } from "@/components/ui/button";

const meta: Meta = {
  title: "Components/Chow/Entities/Editor/FieldDialog",
  component: FieldDialog,
  decorators: [
    (Story) => {
      const form = useForm<CreateFieldInput>({
        resolver: valibotResolver(createFieldSchema),
        defaultValues: {
          logicalName: "",
          physicalName: "",
          fieldType: "",
          description: "",
          placeholder: "",
          required: false,
          isDecimal: false,
          hasMultipleValues: false,
        },
      });

      const handleSubmit: SubmitHandler<CreateFieldInput> = (values) =>
        console.log(values);

      return (
        <Story
          args={{
            children: <FieldForm isUpdate />,
          }}
        />
      );
    },
  ],
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof FieldDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
