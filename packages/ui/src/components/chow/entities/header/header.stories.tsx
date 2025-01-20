import { Meta, StoryObj } from "@storybook/react";
import { EntitiesHeader, EntitiesHeaderActions } from ".";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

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

export const WithActions: Story = {
  args: {
    entityType: "Pages",
    section: "Blog",
    entity: "Articles",
    children: (
      <EntitiesHeaderActions>
        <Button size="sm" variant="ghost">
          Fields
        </Button>
        <Button size="sm">Save</Button>
      </EntitiesHeaderActions>
    ),
  },
};
