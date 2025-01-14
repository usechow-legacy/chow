import { getSections } from "@/actions/sections.actions";
import AppSidebar from "@/components/layout/app-sidebar";
import { getEntities } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@repo/shared";
import { EntitiesHeader, SidebarInset, SidebarProvider } from "@repo/ui";
import { linkEntitiesToSections } from "@/lib/utils";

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
