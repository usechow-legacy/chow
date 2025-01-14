import { Archive, ChevronRight, Layers, Plus } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Entity, Section } from "@repo/shared";

type Props = {
  sections: Array<Section>;
};

export function EntitiesSidebar({
  sections,
  children,
  ...props
}: Props & React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="none" className="ui-flex-1 md:ui-flex" {...props}>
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
            className="hover:ui-bg-transparent active:ui-bg-transparent"
          >
            <div>
              <div className="ui-leading-tight">
                <span className="ui-truncate ui-font-semibold">{title}</span>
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
  sections: Array<Section>;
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
        className="group/collapsible [&[data-state=open]>li>button>svg:first-child]:ui-rotate-90"
        defaultOpen={true}
      >
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <CollapsibleTrigger>
              <ChevronRight className="ui-transition-transform" />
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
};

export function EntitiesSidebarEntity({
  children,
}: EntitiesSidebarEntityProps) {
  return (
    <SidebarMenuSubButton size="sm" asChild>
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
