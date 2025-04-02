"use client";

import { Admin, EntityTypes, Project, Section } from "@chow/shared";
import { SidebarInset, SidebarProvider } from "@chow/ui";
import { ContentSidebar } from "./content-sidebar";
import { IconSidebar } from "./icon-sidebar";

type Props = {
  children: React.ReactNode;
  admin: Admin;
  projects: Array<Project>;
  sections?: Array<Section>;
  entityType?: EntityTypes;
};

export default function AppSidebar({ children, admin, projects, sections = undefined, entityType = undefined }: Props) {
  const hasEntitiesSidebar = sections && entityType;

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "18rem",
          "--sidebar-width-mobile": "18rem",
        } as React.CSSProperties
      }
    >
      <div className="flex h-screen">
        <IconSidebar admin={admin} projects={projects} />
        {hasEntitiesSidebar && <ContentSidebar sections={sections} entityType={entityType} />}
      </div>

      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
