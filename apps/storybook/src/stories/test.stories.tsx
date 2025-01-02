import type { Meta, StoryObj } from "@storybook/react";
import { Test } from "@repo/ui";

const meta = {
  title: "Test/Test",
  component: Test,
  tags: ["autodocs"],
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: "Test component",
  },
};
