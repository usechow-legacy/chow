import { ChevronRight } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

type Props = {
  children: React.ReactNode;
};

export function EntitiesSidebar({ children, ...props }: Props) {
  return (
    <Sidebar
      collapsible="none"
      className="ui:flex-1 ui:md:flex ui:border-sidebar-border ui:border-r"
      {...props}
    >
      {children}
    </Sidebar>
  );
}

export type EntitiesSidebarHeaderProps = {
  title: string;
  children: React.ReactNode;
};

export function EntitiesSidebarHeader({
  title,
  children,
}: EntitiesSidebarHeaderProps) {
  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            className="ui:hover:bg-transparent ui:active:bg-transparent"
          >
            <div>
              <div className="ui:leading-tight">
                <span className="ui:truncate ui:font-semibold">{title}</span>
              </div>

              <SidebarMenuAction asChild>{children}</SidebarMenuAction>
            </div>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
}

export type EntitiesSidebarContentProps = {
  children: React.ReactNode;
};

export function EntitiesSidebarContent({
  children,
}: EntitiesSidebarContentProps) {
  return <SidebarContent>{children}</SidebarContent>;
}

export type EntitiesSidebarSectionProps = {
  title: string;
  children: React.ReactNode;
};

export function EntitiesSidebarSection({
  title,
  children,
}: EntitiesSidebarSectionProps) {
  return (
    <SidebarMenu>
      <Collapsible
        className="group/collapsible ui:[&[data-state=open]>li>button>svg:first-child]:rotate-90"
        defaultOpen={true}
      >
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <CollapsibleTrigger>
              <ChevronRight className="ui:transition-transform ui:size-4 ui:text-muted-foreground" />
              {title}
            </CollapsibleTrigger>
          </SidebarMenuButton>

          <CollapsibleContent>
            <SidebarMenuSub>
              <SidebarMenuSubItem>{children}</SidebarMenuSubItem>
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    </SidebarMenu>
  );
}

export type EntitiesSidebarEntityProps = {
  children: React.ReactNode;
  isActive?: boolean;
};

export function EntitiesSidebarEntity({
  children,
  isActive = false,
}: EntitiesSidebarEntityProps) {
  return (
    <SidebarMenuSubButton size="sm" asChild isActive={isActive}>
      {children}
    </SidebarMenuSubButton>
  );
}

export function EntitiesSidebarSectionEmpty() {
  return (
    <SidebarMenuButton size="sm" disabled>
      <p>Empty Section</p>
    </SidebarMenuButton>
  );
}
