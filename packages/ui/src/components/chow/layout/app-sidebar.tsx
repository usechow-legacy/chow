import { Image, Layers, PanelsTopLeft, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../ui/sidebar";
import { EntitiesSidebar } from "../entities/sidebar/sidebar";
import { cn } from "@/lib/utils";

const items = [
  {
    title: "Models",
    url: "/models",
    icon: Layers,
  },
  {
    title: "Pages",
    url: "/pages",
    icon: PanelsTopLeft,
  },
  {
    title: "Media",
    url: "/media",
    icon: Image,
  },
];

type Props = {
  currentUrl: string;
  entities?: boolean;
};

export function AppSidebar({ currentUrl, entities = false }: Props) {
  return (
    <Sidebar
      collapsible="icon"
      className="ui-overflow-hidden [&>[data-sidebar=sidebar]]:ui-flex-row ui-w-min"
    >
      <Sidebar
        collapsible="none"
        className={cn(
          "!ui-w-[calc(var(--sidebar-width-icon)_+_1px)]",
          entities && "ui-border-r",
        )}
      >
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={item.url === currentUrl}
                    >
                      <a href={item.url}>
                        <item.icon />
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <SidebarMenuButton asChild>
            <a href={"#"}>
              <Settings />
            </a>
          </SidebarMenuButton>
        </SidebarFooter>
      </Sidebar>

      {entities && <EntitiesSidebar />}
    </Sidebar>
  );
}
