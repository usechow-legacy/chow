import { useForm } from "react-hook-form";
import { Meta, StoryObj } from "@storybook/react";
import { Field, FieldType } from "@chow/shared";
import { Form } from "@/components/ui/form";
import { HiddenInput } from "./hidden-input";

const field: Field = {
  id: 2,
  logicalName: "Hidden input",
  physicalName: "hidden_input",
  description: null,
  type: FieldType.HIDDEN_TEXT,
  entity: 1,
  placeholder: "Hidden input placeholder",
  sourceField: null,
  required: true,
  multipleValues: false,
  createdAt: "2025-01-28T22:04:31.509Z",
  updatedAt: "2025-01-28T22:04:31.509Z",
};

const meta: Meta = {
  title: "Components/Chow/Content/Fields/Hidden",
  component: HiddenInput,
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
} satisfies Meta<typeof HiddenInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
