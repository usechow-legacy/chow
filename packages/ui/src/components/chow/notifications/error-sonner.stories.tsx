import type { Meta, StoryObj } from "@storybook/react";
import { ErrorSonner } from "./error-sonner";

const meta: Meta = {
  title: "Components/Chow/Notifications/Error",
  component: ErrorSonner,
  decorators: [(Story) => <Story />],
  tags: ["autodocs"],
} satisfies Meta<typeof ErrorSonner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
