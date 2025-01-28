import type { Meta, StoryObj } from "@storybook/react";
import { SidebarProvider } from "@/components/ui/sidebar";
import {
  EntitiesSidebar,
  EntitiesSidebarContent,
  EntitiesSidebarEntity,
  EntitiesSidebarHeader,
  EntitiesSidebarSection,
  EntitiesSidebarSectionEmpty,
} from "./sidebar";
import { Layers, Plus } from "lucide-react";
import { Section } from "@chow/shared";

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

const sections: Array<Section> = [
  {
    id: 1,
    logicalName: "Shop",
    physicalName: "shop",
    entities: [
      {
        id: 1,
        logicalName: "Checkout",
        physicalName: "checkout",
        description: null,
        section: 1,
        entityType: "pages",
        fields: [],
        createdAt: "2025-01-07T01:11:31.975Z",
        updatedAt: "2025-01-07T01:11:31.975Z",
      },
      {
        id: 2,
        logicalName: "Products",
        physicalName: "products",
        description: null,
        section: 1,
        entityType: "pages",
        fields: [],
        createdAt: "2025-01-07T01:11:31.975Z",
        updatedAt: "2025-01-07T01:11:31.975Z",
      },
      {
        id: 3,
        logicalName: "Orders",
        physicalName: "orders",
        description: null,
        section: 1,
        entityType: "pages",
        fields: [],
        createdAt: "2025-01-07T01:11:31.975Z",
        updatedAt: "2025-01-07T01:11:31.975Z",
      },
    ],
    entityType: "pages",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    logicalName: "Core",
    physicalName: "core",
    entities: [
      {
        id: 4,
        logicalName: "Messages",
        physicalName: "messages",
        description: null,
        section: 2,
        entityType: "pages",
        fields: [],
        createdAt: "2025-01-07T01:11:31.975Z",
        updatedAt: "2025-01-07T01:11:31.975Z",
      },
      {
        id: 5,
        logicalName: "Labels",
        physicalName: "labels",
        description: null,
        section: 2,
        entityType: "pages",
        fields: [],
        createdAt: "2025-01-07T01:11:31.975Z",
        updatedAt: "2025-01-07T01:11:31.975Z",
      },
      {
        id: 6,
        logicalName: "Articles",
        physicalName: "articles",
        description: null,
        section: 2,
        entityType: "pages",
        fields: [],
        createdAt: "2025-01-07T01:11:31.975Z",
        updatedAt: "2025-01-07T01:11:31.975Z",
      },
      {
        id: 6,
        logicalName: "Items",
        physicalName: "items",
        description: null,
        section: 2,
        entityType: "pages",
        fields: [],
        createdAt: "2025-01-07T01:11:31.975Z",
        updatedAt: "2025-01-07T01:11:31.975Z",
      },
    ],
    entityType: "pages",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    logicalName: "Stock",
    physicalName: "stock",
    entities: [],
    entityType: "pages",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const Default: Story = {
  args: {
    children: (
      <div>
        <EntitiesSidebarHeader title="Entities">
          <div>
            <Plus /> <span className="ui-sr-only">Add Project</span>
          </div>
        </EntitiesSidebarHeader>

        <EntitiesSidebarContent sections={sections}>
          {sections.map((section) => (
            <EntitiesSidebarSection
              key={section.physicalName}
              title={section.logicalName}
            >
              {section.entities && section.entities.length > 0 ? (
                section.entities.map((entity) => (
                  <EntitiesSidebarEntity key={entity.physicalName}>
                    <a href="/#">
                      <Layers />
                      <p>{entity.logicalName}</p>
                    </a>
                  </EntitiesSidebarEntity>
                ))
              ) : (
                <EntitiesSidebarSectionEmpty key={section.physicalName} />
              )}
            </EntitiesSidebarSection>
          ))}
        </EntitiesSidebarContent>
      </div>
    ),
  },
};
