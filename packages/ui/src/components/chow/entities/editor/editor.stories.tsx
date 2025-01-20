import type { Meta, StoryObj } from "@storybook/react";
import { Editor } from "./editor";
import { Field, FieldType } from "@repo/shared";

const fields: Array<Field> = [
  {
    id: 1,
    logicalName: "Field 1",
    physicalName: "field_1",
    description: "Field 1 description.",
    type: FieldType.TEXT,
    entity: 1,
    required: true,
    placeholder: "",
    multipleValues: false,
    sourceField: null,
    createdAt: "",
    updatedAt: "",
  },
  {
    id: 2,
    logicalName: "Field 2",
    physicalName: "field_2",
    description: "Field 2 description.",
    type: FieldType.TEXT,
    entity: 1,
    required: true,
    placeholder: "",
    multipleValues: false,
    sourceField: null,
    createdAt: "",
    updatedAt: "",
  },
  {
    id: 3,
    logicalName: "Field 3",
    physicalName: "field_3",
    description: "Field 3 description.",
    type: FieldType.TEXT,
    entity: 1,
    required: true,
    placeholder: "",
    multipleValues: false,
    sourceField: null,
    createdAt: "",
    updatedAt: "",
  },
  {
    id: 4,
    logicalName: "Field 4",
    physicalName: "field_4",
    description: "Field 4 description.",
    type: FieldType.TEXT,
    entity: 1,
    required: true,
    placeholder: "",
    multipleValues: false,
    sourceField: null,
    createdAt: "",
    updatedAt: "",
  },
];

const meta = {
  title: "Components/Chow/Entities/Editor/Editor",
  component: Editor,
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof Editor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { fields },
};

export const Empty: Story = {
  args: { fields: [] },
};
