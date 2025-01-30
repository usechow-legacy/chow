"use client";

import Link from "next/link";
import { Image, Layers, PanelsTopLeft, Plus, Settings } from "lucide-react";
import {
  EntitiesSidebar,
  EntitiesSidebarContent,
  EntitiesSidebarEntity,
  EntitiesSidebarHeader,
  EntitiesSidebarSection,
  EntitiesSidebarSectionEmpty,
  Logo,
  NavigationSidebar,
  NavigationSidebarContent,
  NavigationSidebarFooter,
  NavigationSidebarHeader,
  NavigationSidebarItem,
  Sidebar,
} from "@chow/ui";
import { useParams, usePathname } from "next/navigation";
import { EntityTypes, Section } from "@chow/shared";
import CreateEntityDialogForm from "../entities/create-entity-dialog-form";

const items = [
  {
    id: 0,
    name: "Models",
    url: "/models",
    icon: <Layers />,
  },
  {
    id: 1,
    name: "Pages",
    url: "/pages",
    icon: <PanelsTopLeft />,
  },
  {
    id: 2,
    name: "Media",
    url: "/media",
    icon: <Image />,
  },
];

type Props = {
  sections?: Array<Section>;
  entityType?: EntityTypes;
};

export default function AppSidebar({ sections = undefined, entityType = undefined }: Props) {
  const params = useParams<{ project: string; entity?: string }>();
  const pathname = usePathname();
  const currentPath = pathname.split("/").at(2) || "models";

  if (sections === undefined || entityType === undefined) {
    return <NavigationSidebarComponent project={params.project} current={currentPath} />;
  }

  return (
    <Sidebar collapsible="icon" className="overflow-hidden [&>[data-sidebar=sidebar]]:flex-row">
      <NavigationSidebarComponent project={params.project} current={currentPath} />

      <EntitiesSidebar>
        <EntitiesSidebarHeader title="Entities">
          <div>
            <CreateEntityDialogForm project={params.project} entityType={entityType}>
              <Plus size={16} /> <span className="sr-only">Add Project</span>
            </CreateEntityDialogForm>
          </div>
        </EntitiesSidebarHeader>

        <EntitiesSidebarContent>
          {sections.map((section) => (
            <EntitiesSidebarSection key={section.physicalName} title={section.logicalName}>
              {section.entities && section.entities.length > 0 ? (
                section.entities.map((entity) => (
                  <EntitiesSidebarEntity
                    key={entity.physicalName}
                    isActive={!!params.entity && params.entity === entity.physicalName}
                  >
                    <Link href={`/${params.project}/${entityType}/${entity.physicalName}`}>
                      <Layers />
                      <p>{entity.logicalName}</p>
                    </Link>
                  </EntitiesSidebarEntity>
                ))
              ) : (
                <EntitiesSidebarSectionEmpty key={section.physicalName} />
              )}
            </EntitiesSidebarSection>
          ))}
        </EntitiesSidebarContent>
      </EntitiesSidebar>
    </Sidebar>
  );
}

function NavigationSidebarComponent({ project, current }: { project: string; current: string }) {
  return (
    <NavigationSidebar>
      <NavigationSidebarHeader>
        <Link href="/" className="p-0 border-none">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <Logo />
          </div>
        </Link>
      </NavigationSidebarHeader>

      <NavigationSidebarContent>
        {items.map((item) => (
          <NavigationSidebarItem key={item.id} name={item.name} isActive={`/${current}` === item.url}>
            <Link href={`/${project}${item.url}`}>{item.icon}</Link>
          </NavigationSidebarItem>
        ))}
      </NavigationSidebarContent>

      <NavigationSidebarFooter>
        <NavigationSidebarItem name="Settings" isActive={false}>
          <Link href={`/${project}/settings`}>
            <Settings />
          </Link>
        </NavigationSidebarItem>
      </NavigationSidebarFooter>
    </NavigationSidebar>
  );
}
