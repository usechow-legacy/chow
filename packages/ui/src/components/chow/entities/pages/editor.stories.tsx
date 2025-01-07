import type { Meta, StoryObj } from "@storybook/react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PagesEditor } from "./editor";

const meta: Meta = {
  title: "Components/Chow/Entities/Pages/Editor",
  component: PagesEditor,
  decorators: [
    (Story) => (
      <SidebarProvider>
        <Story />
      </SidebarProvider>
    ),
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof PagesEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
