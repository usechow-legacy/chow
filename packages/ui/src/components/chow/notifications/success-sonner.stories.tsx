import type { Meta, StoryObj } from "@storybook/react";
import { SuccessSonner } from "./success-sonner";

const meta: Meta = {
  title: "Components/Chow/Notifications/Success",
  component: SuccessSonner,
  decorators: [(Story) => <Story />],
  tags: ["autodocs"],
} satisfies Meta<typeof SuccessSonner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
