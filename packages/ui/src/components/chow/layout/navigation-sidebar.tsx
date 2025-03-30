import { cn } from "@/lib/utils";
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

export type NavigationSidebarProps = {
  children: React.ReactNode;
  hasEntitiesSidebar?: boolean;
};

export function NavigationSidebar({
  children,
  hasEntitiesSidebar = false,
}: NavigationSidebarProps) {
  return (
    <Sidebar
      collapsible={hasEntitiesSidebar ? "none" : "icon"}
      className={cn(
        "ui-border-sidebar-border ui-border-r",
        hasEntitiesSidebar && "!ui-w-[calc(var(--sidebar-width-icon)_+_1px)]",
      )}
    >
      {children}
    </Sidebar>
  );
}

export type NavigationSidebarHeaderProps = {
  children: React.ReactNode;
};

export function NavigationSidebarHeader({
  children,
}: NavigationSidebarHeaderProps) {
  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" asChild className="md:ui-h-8 md:ui-p-0">
            {children}
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
}

type NavigationSidebarLogoProps = {
  children: React.ReactNode;
};

export function NavigationSidebarLogo({
  children,
}: NavigationSidebarLogoProps) {
  return (
    <div className="ui-flex ui-aspect-square ui-size-8 ui-items-center ui-justify-center ui-rounded-lg ui-bg-sidebar-primary ui-text-sidebar-primary-foreground">
      {children}
    </div>
  );
}

export type NavigationSidebarContentProps = {
  children: React.ReactNode;
};

export function NavigationSidebarContent({
  children,
}: NavigationSidebarContentProps) {
  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>{children}</SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
}

export type NavigationSidebarItemProps = {
  children: React.ReactNode;
  name: string;
  isActive?: boolean;
};

export function NavigationSidebarItem({
  children,
  name,
  isActive = false,
}: NavigationSidebarItemProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={isActive} tooltip={name}>
        {children}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export type NavigationSidebarFooterProps = {
  children: React.ReactNode;
};

export function NavigationSidebarFooter({
  children,
}: NavigationSidebarFooterProps) {
  return (
    <SidebarFooter>
      <SidebarMenu>{children}</SidebarMenu>
    </SidebarFooter>
  );
}
