import type { Meta, StoryObj } from "@storybook/react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";

const meta: Meta = {
  title: "Components/Chow/Sidebar",
  component: AppSidebar,
  decorators: [
    (Story) => (
      <SidebarProvider className="">
        <Story />
      </SidebarProvider>
    ),
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof AppSidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    currentUrl: "/models",
    entities: false,
  },
};

export const Entities: Story = {
  args: {
    currentUrl: "/models",
    entities: true,
  },
};
