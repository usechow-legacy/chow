import CreateEntityDialogForm from "@/components/entities/create-entity-dialog-form";
import { EntityTypes, Section } from "@chow/shared";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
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
  useSidebar,
} from "@chow/ui";
import { ChevronRight, Layers, Plus } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";

type Props = {
  sections: Array<Section>;
  entityType: EntityTypes;
};

export function ContentSidebar({ sections, entityType }: Props) {
  const params = useParams<{ project: string; entity?: string }>();
  const { open } = useSidebar();

  return (
    <Sidebar
      collapsible="none"
      className={`border-r transition-all duration-300 ease-in-out ${!open ? "w-0 opacity-0 overflow-hidden" : "w-64 opacity-100"}`}
    >
      <SidebarHeader className="p-0">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                className="hover:bg-transparent active:bg-transparent w-full inline-flex items-center justify-between"
              >
                <div>
                  <div className="leading-tight">
                    <span className="truncate font-semibold">Entities</span>
                  </div>

                  <SidebarMenuAction asChild>
                    <CreateEntityDialogForm project={params.project} entityType={entityType}>
                      <Plus size={16} /> <span className="sr-only">Add Entity</span>
                    </CreateEntityDialogForm>
                  </SidebarMenuAction>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
      </SidebarHeader>

      <SidebarContent>
        {sections.map((section) => (
          <SidebarMenu key={section.id}>
            <Collapsible
              className="group/collapsible [&[data-state=open]>li>button>svg:first-child]:rotate-90"
              defaultOpen={true}
            >
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <CollapsibleTrigger>
                    <ChevronRight className="transition-transform size-4 text-muted-foreground" />
                    {section.logicalName}
                  </CollapsibleTrigger>
                </SidebarMenuButton>

                <CollapsibleContent>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      {section.entities && section.entities.length > 0 ? (
                        section.entities.map((entity) => (
                          <SidebarMenuSubButton
                            key={entity.physicalName}
                            isActive={!!params.entity && params.entity === entity.physicalName}
                            asChild
                            onClick={() => {
                              console.log({ isActive: !!params.entity && params.entity === entity.physicalName });
                            }}
                          >
                            <Link href={`/${params.project}/${entityType}/${entity.physicalName}`}>
                              <Layers className="size-4" />
                              <p>{entity.logicalName}</p>
                            </Link>
                          </SidebarMenuSubButton>
                        ))
                      ) : (
                        <SidebarMenuButton size="sm" disabled>
                          <p>Empty Section</p>
                        </SidebarMenuButton>
                      )}
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          </SidebarMenu>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
