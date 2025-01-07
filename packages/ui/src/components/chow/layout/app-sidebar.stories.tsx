import type { Meta, StoryObj } from "@storybook/react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";

const meta: Meta = {
  title: "Components/Chow/Layout/Sidebar",
  component: AppSidebar,
  decorators: [
    (Story) => (
      <SidebarProvider>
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
    entities: undefined,
  },
};

export const Entities: Story = {
  args: {
    currentUrl: "/models",
    sections: [
      {
        id: 1,
        logicalName: "Shop",
        physicalName: "shop",
        entities: [
          {
            id: 1,
            logicalName: "Checkout",
            PhysicalName: "checkout",
            description: null,
            section: 1,
            entityType: "pages",
            createdAt: "2025-01-07T01:11:31.975Z",
            updatedAt: "2025-01-07T01:11:31.975Z",
          },
          {
            id: 2,
            logicalName: "Products",
            PhysicalName: "products",
            description: null,
            section: 1,
            entityType: "pages",
            createdAt: "2025-01-07T01:11:31.975Z",
            updatedAt: "2025-01-07T01:11:31.975Z",
          },
          {
            id: 3,
            logicalName: "Orders",
            PhysicalName: "orders",
            description: null,
            section: 1,
            entityType: "pages",
            createdAt: "2025-01-07T01:11:31.975Z",
            updatedAt: "2025-01-07T01:11:31.975Z",
          },
        ],
        entityType: "pages",
        createdAt: "2025-01-07T01:09:26.460Z",
        updatedAt: "2025-01-07T01:09:26.460Z",
      },
      {
        id: 2,
        logicalName: "Core",
        physicalName: "core",
        entities: [
          {
            id: 4,
            logicalName: "Messages",
            PhysicalName: "messages",
            description: null,
            section: 2,
            entityType: "pages",
            createdAt: "2025-01-07T01:11:31.975Z",
            updatedAt: "2025-01-07T01:11:31.975Z",
          },
          {
            id: 5,
            logicalName: "Labels",
            PhysicalName: "labels",
            description: null,
            section: 2,
            entityType: "pages",
            createdAt: "2025-01-07T01:11:31.975Z",
            updatedAt: "2025-01-07T01:11:31.975Z",
          },
          {
            id: 6,
            logicalName: "Articles",
            PhysicalName: "articles",
            description: null,
            section: 2,
            entityType: "pages",
            createdAt: "2025-01-07T01:11:31.975Z",
            updatedAt: "2025-01-07T01:11:31.975Z",
          },
          {
            id: 6,
            logicalName: "Items",
            PhysicalName: "items",
            description: null,
            section: 2,
            entityType: "pages",
            createdAt: "2025-01-07T01:11:31.975Z",
            updatedAt: "2025-01-07T01:11:31.975Z",
          },
        ],
        entityType: "pages",
        createdAt: "2025-01-07T01:09:35.728Z",
        updatedAt: "2025-01-07T01:09:35.728Z",
      },
      {
        id: 2,
        logicalName: "Stock",
        physicalName: "stock",
        entities: [],
        entityType: "pages",
        createdAt: "2025-01-07T01:09:26.460Z",
        updatedAt: "2025-01-07T01:09:26.460Z",
      },
    ],
  },
};
