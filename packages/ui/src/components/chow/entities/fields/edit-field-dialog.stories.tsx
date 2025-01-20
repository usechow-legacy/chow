import type { Meta, StoryObj } from "@storybook/react";
import { EditFieldDialog } from "./edit-field-dialog";

const meta = {
  title: "Components/Chow/Entities/EditFieldDialog",
  component: EditFieldDialog,
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof EditFieldDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
