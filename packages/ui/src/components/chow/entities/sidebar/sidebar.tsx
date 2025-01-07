import { ChevronRight, Layers, Plus } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
} from "@/components/ui/sidebar";
import { Entity } from "@repo/shared";

type Props = {
  sections: Array<{ id: number; label: string; entities: Array<Entity> }>;
};

export function EntitiesSidebar({
  sections,
  ...props
}: Props & React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="none" className="ui-flex-1 md:ui-flex" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="hover:ui-bg-transparent active:ui-bg-transparent"
            >
              <div>
                <div className="ui-leading-tight">
                  <span className="ui-truncate ui-font-semibold">Models</span>
                </div>

                <SidebarMenuAction>
                  <Plus /> <span className="ui-sr-only">Add Project</span>
                </SidebarMenuAction>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroupContent>
          <SidebarMenu>
            {sections.map((section) => (
              <Entities key={section.id} section={section} />
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarContent>
    </Sidebar>
  );
}

function Entities({
  section,
}: {
  section: { id: number; label: string; entities: Array<Entity> };
}) {
  return (
    <SidebarMenuItem>
      <Collapsible
        className="group/collapsible [&[data-state=open]>button>svg:first-child]:ui-rotate-90"
        defaultOpen={section.id === 0}
      >
        <CollapsibleTrigger asChild>
          <SidebarMenuButton>
            <ChevronRight className="ui-transition-transform" />
            {section.label}
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {section.entities.map((entity) => (
              <SidebarMenuButton key={entity.id} size="sm">
                <Layers />
                <p>{entity.logicalName}</p>
              </SidebarMenuButton>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </Collapsible>
    </SidebarMenuItem>
  );
}
