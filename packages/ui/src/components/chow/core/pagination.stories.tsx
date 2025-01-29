import { Meta, StoryObj } from "@storybook/react";
import Pagination from "./pagination";

const meta: Meta = {
  title: "Components/Chow/Core/Pagination",
  component: Pagination,
  decorators: [(Story) => <Story />],
  tags: ["autodocs"],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
