import { Meta, StoryObj } from "@storybook/react";
import { EntitiesHeader } from ".";
import { SidebarProvider } from "@/components/ui/sidebar";

const meta: Meta = {
  title: "Components/Chow/Entities/Header",
  component: EntitiesHeader,
  decorators: [
    (Story) => (
      <SidebarProvider>
        <Story />
      </SidebarProvider>
    ),
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof EntitiesHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { entityType: "Pages", section: "Blog", entity: "Articles" },
};
