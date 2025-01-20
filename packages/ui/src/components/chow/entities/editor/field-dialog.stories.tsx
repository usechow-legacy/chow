import type { Meta, StoryObj } from "@storybook/react";
import { FieldDialog, FieldDialogContent } from "./field-dialog";

const meta = {
  title: "Components/Chow/Entities/Editor/FieldDialog",
  component: FieldDialog,
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof FieldDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <FieldDialogContent>
        <p>Create field</p>
      </FieldDialogContent>
    ),
  },
};
