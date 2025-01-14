import { getProjects } from "@/actions/projects.actions";
import Links from "./components/links";
import { getCurrentAdmin } from "@/actions/admins.actions";
import StatusBar from "@/components/layout/status-bar";
import { getSections } from "@/actions/sections.actions";
import AppSidebar from "@/components/layout/app-sidebar";
import { getEntities } from "@/lib/services/entities.service";
import { Entity, EntityTypesEnum, Section } from "@repo/shared";
import { EntitiesHeader, SidebarInset, SidebarProvider } from "@repo/ui";

export default async function Layout(props: { params: Promise<{ project: string }>; children: React.ReactNode }) {
  const params = await props.params;
  const { children } = props;

  const sections = await getSections({ type: EntityTypesEnum.PAGES, project: params.project });
  const entities = await getEntities({ type: EntityTypesEnum.PAGES, project: params.project });

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "20rem",
          "--sidebar-width-mobile": "20rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar sections={linkEntitiesToSections(sections, entities)} />

      <SidebarInset>
        <EntitiesHeader />

        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}

function linkEntitiesToSections(sections: Array<Section>, entities: Array<Entity>) {
  const sectionsWithEntities: Array<Section> = sections.map((section) => ({
    ...section,
    entities: [],
  }));
  const sectionsMap = new Map(sectionsWithEntities.map((section) => [section.id, section]));

  entities.forEach((entity) => {
    const section = entity.section && sectionsMap.has(entity.section) ? sectionsMap.get(entity.section) : null;

    if (section && section.entities) {
      section.entities.push(entity);
    }
  });

  return sectionsWithEntities;
}
