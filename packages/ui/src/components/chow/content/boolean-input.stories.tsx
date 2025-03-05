import { useForm } from "react-hook-form";
import { Meta, StoryObj } from "@storybook/react";
import { Field, FieldType } from "@chow/shared";
import { Form } from "@/components/ui/form";
import { BooleanInput } from "./boolean-input";

const field: Field = {
  id: 2,
  logicalName: "Boolean Input",
  physicalName: "boolean_input",
  description: null,
  type: FieldType.BOOLEAN,
  entity: 1,
  placeholder: "Boolean input placeholder",
  sourceField: null,
  required: false,
  multipleValues: false,
  createdAt: "2025-01-28T22:04:31.509Z",
  updatedAt: "2025-01-28T22:04:31.509Z",
};

const meta: Meta = {
  title: "Components/Chow/Content/Fields/Boolean",
  component: BooleanInput,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => {
      const form = useForm<Record<string, string>>();

      return (
        <Form {...form}>
          <form className="ui-w-64">
            <Story args={{ currentField: field }} />
          </form>
        </Form>
      );
    },
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof BooleanInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithDescription: Story = {
  args: {
    currentField: { ...field, description: "Boolean input description" },
  },
};
