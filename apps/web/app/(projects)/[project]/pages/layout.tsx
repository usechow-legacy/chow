import { getSections } from "@/actions/sections.actions";
import { getEntities } from "@/lib/services/entities.service";
import { Entity, EntityTypesEnum, Section } from "@repo/shared";
import { AppSidebar, Button, Header, SidebarInset, SidebarProvider } from "@repo/ui";
import { Check } from "lucide-react";

export default async function Layout(props: { children: React.ReactNode; params: Promise<{ project: string }> }) {
  const params = await props.params;
  const { children } = props;

  const sections = await getSections({ type: EntityTypesEnum.PAGES, project: params.project });
  const entities = await getEntities({ type: EntityTypesEnum.PAGES, project: params.project });

  return (
    <SidebarProvider>
      <AppSidebar currentUrl="/models" sections={linkEntitiesToSections(sections, entities)} />
      <SidebarInset>
        <Header title="Articles" helper="#articles">
          <Button size="sm">Save</Button>
        </Header>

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
