import type { Meta, StoryObj } from "@storybook/react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Navigation } from "./navigation";

const meta: Meta = {
  title: "Components/Chow/Navigation",
  component: Navigation,
  decorators: [
    (Story) => (
      <div className="ui-dark">
        <SidebarProvider>
          <Story />
        </SidebarProvider>
      </div>
    ),
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    currentUrl: "/models",
  },
};
