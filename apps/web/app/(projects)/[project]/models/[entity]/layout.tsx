import { getEntityByName } from "@/lib/services/entities.service";
import { getSectionById } from "@/lib/services/sections.service";
import { getEntityTypeLabel } from "@/lib/utils";
import { EntityTypesEnum } from "@chow/shared";
import { Button, EntitiesHeader, EntitiesHeaderActions } from "@chow/ui";
import Link from "next/link";

type Props = {
  children: React.ReactNode;
  params: Promise<{ project: string; entity: string }>;
};

export default async function Layout({ children, params }: Props) {
  const { project, entity: page } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.MODELS, project, entityName: page });
  const section = entity.section && (await getSectionById({ project, id: entity.section }));

  return (
    <div className="flex flex-col h-full max-h-screen">
      <EntitiesHeader
        entityType={getEntityTypeLabel(entity.entityType)}
        section={section ? section.logicalName : "No section"}
        entity={entity.logicalName}
      >
        <EntitiesHeaderActions>
          <Button size="sm" variant="ghost" asChild>
            <Link href={`/${project}/models/${page}/editor`}>Fields</Link>
          </Button>
          <Button size="sm">Save</Button>
        </EntitiesHeaderActions>
      </EntitiesHeader>

      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
    </div>
  );
}
