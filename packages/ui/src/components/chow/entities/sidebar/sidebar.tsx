import { Archive, ChevronRight, Layers, Plus } from "lucide-react";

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
import { Section } from "@repo/shared";

type Props = {
  sections: Array<Section>;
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

function Entities({ section }: { section: Section }) {
  return (
    <SidebarMenuItem>
      <Collapsible
        className="group/collapsible [&[data-state=open]>button>svg:first-child]:ui-rotate-90"
        defaultOpen={true}
      >
        <CollapsibleTrigger asChild>
          <SidebarMenuButton>
            <ChevronRight className="ui-transition-transform" />
            {section.logicalName}
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {section.entities && section.entities.length > 0 ? (
              section.entities.map((entity) => (
                <SidebarMenuButton key={entity.physicalName} size="sm">
                  <Layers />
                  <p>{entity.logicalName}</p>
                </SidebarMenuButton>
              ))
            ) : (
              <SidebarMenuButton key={section.physicalName} size="sm" disabled>
                <p>Empty Section</p>
              </SidebarMenuButton>
            )}
          </SidebarMenuSub>
        </CollapsibleContent>
      </Collapsible>
    </SidebarMenuItem>
  );
}
