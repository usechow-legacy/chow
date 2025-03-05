import { Meta, StoryObj } from "@storybook/react";
import { RichTextInput } from "./rich-text-input";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui";
import { Field, FieldType } from "@chow/shared";

const field: Field = {
  id: 1,
  logicalName: "Rich Field",
  physicalName: "rich_field",
  description: null,
  type: FieldType.RICH_TEXT,
  entity: 1,
  placeholder: "Type some text",
  sourceField: null,
  required: true,
  multipleValues: false,
  createdAt: "2025-01-28T22:04:31.509Z",
  updatedAt: "2025-01-28T22:04:31.509Z",
};

const meta: Meta = {
  title: "Components/Chow/Content/Fields/RichText",
  component: RichTextInput,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => {
      const form = useForm<Record<string, string>>();

      return (
        <Form {...form}>
          <form>
            <Story
              args={{
                currentField: field,
              }}
            />
          </form>
        </Form>
      );
    },
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof RichTextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
