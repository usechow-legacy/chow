import type { Meta, StoryObj } from "@storybook/react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { EntitiesSidebar } from "./sidebar";

const meta: Meta = {
  title: "Components/Chow/Entities/Sidebar",
  component: EntitiesSidebar,
  decorators: [
    (Story) => (
      <SidebarProvider>
        <Story />
      </SidebarProvider>
    ),
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof EntitiesSidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    currentUrl: "/models",
    entities: [
      {
        id: 0,
        label: "No section",
        items: ["Users", "Messages"],
      },
      {
        id: 1,
        label: "Blog",
        items: ["Authors", "Articles", "Categories"],
      },
    ],
  },
};
