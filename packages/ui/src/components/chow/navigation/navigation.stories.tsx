import type { Meta, StoryObj } from "@storybook/react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Navigation } from "./navigation";

const SidebarWrapper = () => {
  return (
    <SidebarProvider>
      <Navigation />
      <main>
        <SidebarTrigger />
      </main>
    </SidebarProvider>
  );
};

const meta = {
  title: "Components/Chow/Navigation",
  component: Navigation,
  decorators: [() => <SidebarWrapper />],
  tags: ["autodocs"],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
