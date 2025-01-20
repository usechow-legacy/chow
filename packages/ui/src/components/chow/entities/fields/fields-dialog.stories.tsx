import type { Meta, StoryObj } from "@storybook/react";
import { FieldsDialog, FieldsDialogContent } from "./fields-dialog";
import { Button } from "@/components/ui/button";

const meta = {
  title: "Components/Chow/Entities/FieldsDialog",
  component: FieldsDialog,
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof FieldsDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <FieldsDialogContent>
        <Button size="sm" variant="ghost">
          Fields
        </Button>
      </FieldsDialogContent>
    ),
  },
};
