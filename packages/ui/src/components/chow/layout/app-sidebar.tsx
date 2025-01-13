"use client";

import {
  Image,
  Layers,
  LucideIcon,
  PanelsTopLeft,
  Settings,
} from "lucide-react";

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
import Logo from "../core/logo";
import { Section } from "@repo/shared";

type Props = {
  children: React.ReactNode;
  sections?: Array<Section>;
};

export function AppSidebar({
  children,
  sections = undefined,
  ...props
}: Props & React.ComponentProps<typeof Sidebar>) {
  if (sections === undefined) {
    return <NavigationSidebar>{children}</NavigationSidebar>;
  }

  return (
    <Sidebar
      collapsible="icon"
      className="ui-overflow-hidden [&>[data-sidebar=sidebar]]:ui-flex-row"
      {...props}
    >
      <NavigationSidebar>{children}</NavigationSidebar>
      <EntitiesSidebar sections={sections} />
    </Sidebar>
  );
}

export type NavigationSidebarProps = {
  children: React.ReactNode;
};

export function NavigationSidebar({ children }: NavigationSidebarProps) {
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
          <SidebarGroupContent>{children}</SidebarGroupContent>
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

export type NavigationSidebarItemProps = {
  id: number;
  name: string;
  url: string;
  icon: LucideIcon;
  isActive?: boolean;
};

export function NavigationSidebarItem({
  id,
  name,
  url,
  icon: Icon,
  isActive = false,
}: NavigationSidebarItemProps) {
  return (
    <SidebarMenuItem key={id}>
      <SidebarMenuButton asChild isActive={isActive} tooltip={name}>
        <a href={url}>
          <Icon />
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
