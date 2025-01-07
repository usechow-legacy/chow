import { Image, Layers, PanelsTopLeft, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../ui/sidebar";
import { EntitiesSidebar } from "../entities/sidebar/sidebar";
import { cn } from "@/lib/utils";
import Logo from "../core/logo";
import { Entity } from "@repo/shared";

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
  sections?: Array<{ id: number; label: string; entities: Array<Entity> }>;
};

export function AppSidebar({
  currentUrl,
  sections = undefined,
  ...props
}: Props & React.ComponentProps<typeof Sidebar>) {
  if (sections === undefined) {
    return <NavigationSidebar currentUrl={currentUrl} />;
  }

  return (
    <Sidebar
      collapsible="icon"
      className="ui-overflow-hidden [&>[data-sidebar=sidebar]]:ui-flex-row"
      {...props}
    >
      <NavigationSidebar currentUrl={currentUrl} />
      <EntitiesSidebar sections={sections} />
    </Sidebar>
  );
}

export function NavigationSidebar({ currentUrl }: { currentUrl: string }) {
  return (
    <Sidebar
      collapsible="none"
      className="!ui-w-[calc(var(--sidebar-width-icon)_+_1px)] ui-border-r"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              asChild
              className="md:ui-h-8 md:ui-p-0"
            >
              <a href="/">
                <div className="ui-flex ui-aspect-square ui-size-8 ui-items-center ui-justify-center ui-rounded-lg ui-bg-sidebar-primary ui-text-sidebar-primary-foreground">
                  <Logo />
                </div>
                <div className="ui-grid ui-flex-1 ui-text-left ui-text-sm ui-leading-tight">
                  <span className="ui-truncate ui-font-semibold">Chow</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={item.url === currentUrl}>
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
  );
}
