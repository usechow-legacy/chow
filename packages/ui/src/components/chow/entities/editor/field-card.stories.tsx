import type { Meta, StoryObj } from "@storybook/react";
import { FieldCard } from "./field-card";
import { FieldType } from "@repo/shared";

const meta = {
  title: "Components/Chow/Entities/Editor/FieldCard",
  component: FieldCard,
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof FieldCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    field: {
      id: 1,
      logicalName: "Title",
      physicalName: "title",
      description: "Article's title.",
      type: FieldType.TEXT,
      entity: 1,
      required: true,
      placeholder: "",
      multipleValues: false,
      sourceField: null,
      createdAt: "",
      updatedAt: "",
    },
    className: "ui-w-96",
  },
};
