import type { Meta, StoryObj } from "@storybook/react";
import { SettingsDialog } from "./dialog";
import { Button } from "@/components/ui/button";

const meta: Meta = {
  title: "Components/Chow/Settings/Dialog",
  component: SettingsDialog,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => {
      return <Story />;
    },
  ],
  argTypes: {},
} satisfies Meta<typeof SettingsDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <Button size="sm">Open Dialog</Button>,
  },
};
