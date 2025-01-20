import { getEntityByName } from "@/lib/services/entities.service";
import { getSectionById } from "@/lib/services/sections.service";
import { EntityTypes, EntityTypesEnum } from "@repo/shared";
import { Button, EntitiesHeader, EntitiesHeaderActions } from "@repo/ui";

type Props = {
  params: Promise<{ project: string; page: string }>;
};

export default async function Page({ params }: Props) {
  const { project, page } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.PAGES, project, entityName: page });
  const section = entity.section && (await getSectionById({ project, id: entity.section }));

  return (
    <div>
      <EntitiesHeader
        entityType={getEntityTypeLabel(entity.entityType)}
        section={section ? section.logicalName : "No section"}
        entity={entity.logicalName}
      >
        <EntitiesHeaderActions>
          <Button size="sm" variant="ghost">
            Fields
          </Button>
          <Button size="sm">Save</Button>
        </EntitiesHeaderActions>
      </EntitiesHeader>

      {entity.logicalName}
    </div>
  );
}

const getEntityTypeLabel = (entityType: string) => {
  return `${entityType.charAt(0).toUpperCase()}${entityType.slice(1)}` as EntityTypes;
};
