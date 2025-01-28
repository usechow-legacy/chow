import { EntityTypesEnum } from "@chow/shared";
import { getEntities } from "@/lib/services/entities.service";
import { linkEntitiesToSections } from "@/lib/utils";
import MainLayout from "@/components/layout/main-layout";
import { getSections } from "@/lib/services/sections.service";

export default async function Layout(props: { params: Promise<{ project: string }>; children: React.ReactNode }) {
  const params = await props.params;
  const { children } = props;

  const sections = await getSections({ type: EntityTypesEnum.PAGES, project: params.project });
  const entities = await getEntities({ type: EntityTypesEnum.PAGES, project: params.project });

  return (
    <MainLayout sections={linkEntitiesToSections(sections, entities)} entityType={EntityTypesEnum.PAGES}>
      {children}
    </MainLayout>
  );
}
