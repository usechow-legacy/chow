import { ChevronRight, Layers, Plus } from "lucide-react";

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
  SidebarRail,
} from "@/components/ui/sidebar";
import SelectWithSearch from "@/components/origin/select/select-with-search";

const data = [
  { id: 0, label: "No section", items: ["Items", "Products", "Users"] },
  { id: 1, label: "Blog", items: ["Authors", "Articles", "Categories"] },
];

export function EntitiesSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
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
            {data.map((section) => (
              <Entities key={section.id} section={section} />
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

function Entities({
  section,
}: {
  section: { id: number; label: string; items: Array<string> };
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
            {section.items.map((entity) => (
              <SidebarMenuButton key={entity} size="sm">
                <Layers />
                <p>{entity}</p>
              </SidebarMenuButton>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </Collapsible>
    </SidebarMenuItem>
  );
}
