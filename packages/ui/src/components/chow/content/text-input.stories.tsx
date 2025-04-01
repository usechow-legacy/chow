import { useForm } from "react-hook-form";
import { Meta, StoryObj } from "@storybook/react";
import { Field } from "@chow/shared";
import { TextInput } from "./text-input";
import { Form } from "@/components/ui/form";

const field: Field = {
  id: 2,
  logicalName: "Text Field",
  physicalName: "text_field",
  description: null,
  type: 0,
  entity: 1,
  placeholder: "Type some text",
  sourceField: null,
  required: true,
  multipleValues: false,
  createdAt: "2025-01-28T22:04:31.509Z",
  updatedAt: "2025-01-28T22:04:31.509Z",
};

const meta: Meta = {
  title: "Components/Chow/Content/Fields/Text",
  component: TextInput,
  decorators: [
    (Story) => {
      const form = useForm<Record<string, string>>();

      return (
        <Form {...form}>
          <form className="ui:w-64">
            <Story args={{ form, currentField: field }} />
          </form>
        </Form>
      );
    },
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
