import type { Meta, StoryObj } from "@storybook/react";
import { SidebarProvider } from "@/components/ui/sidebar";
import {
  NavigationSidebar,
  NavigationSidebarContent,
  NavigationSidebarFooter,
  NavigationSidebarHeader,
  NavigationSidebarItem,
} from "./navigation-sidebar";
import { Layers, PanelsTopLeft, Settings, Image } from "lucide-react";
import { Logo } from "../core";

const meta: Meta = {
  title: "Components/Chow/Layout/Sidebar",
  component: NavigationSidebar,
  decorators: [
    (Story) => (
      <SidebarProvider defaultOpen={false}>
        <Story />
      </SidebarProvider>
    ),
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof NavigationSidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  {
    id: 0,
    name: "Models",
    url: "/models",
    icon: <Layers />,
  },
  {
    id: 1,
    name: "Pages",
    url: "/pages",
    icon: <PanelsTopLeft />,
  },
  {
    id: 2,
    name: "Media",
    url: "/media",
    icon: <Image />,
  },
];

export const Default: Story = {
  args: {
    hasEntitiesSidebar: false,
    children: (
      <div className="ui:flex ui:flex-col ui:items-center">
        <NavigationSidebarHeader>
          <a href="/" className="ui:p-0 ui:border-none">
            <div className="ui:flex ui:aspect-square ui:size-8 ui:items-center ui:justify-center ui:rounded-lg ui:bg-sidebar-primary ui:text-sidebar-primary-foreground">
              <Logo />
            </div>
          </a>
        </NavigationSidebarHeader>

        <NavigationSidebarContent>
          {items.map((item) => (
            <NavigationSidebarItem
              key={item.id}
              name={item.name}
              isActive={item.url === "/models"}
            >
              <a href={item.url}>{item.icon}</a>
            </NavigationSidebarItem>
          ))}
        </NavigationSidebarContent>

        <NavigationSidebarFooter>
          <a href={"#"}>
            <Settings size={16} />
          </a>
        </NavigationSidebarFooter>
      </div>
    ),
  },
};
