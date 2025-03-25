import {getEntityByName} from "@/lib/services/entities.service";
import {getSectionById} from "@/lib/services/sections.service";
import {EntityTypes, EntityTypesEnum} from "@chow/shared";
import {Button, EntitiesHeader, EntitiesHeaderActions, EntitiesHeaderPath} from "@chow/ui";
import Link from "next/link";

type Props = {
  children: React.ReactNode;
  params: Promise<{ project: string; entity: string }>;
};

export default async function Layout({children, params}: Props) {
  const {project, entity: page} = await params;
  const entity = await getEntityByName({type: EntityTypesEnum.PAGES, project, entityName: page});
  const section = entity.section && (await getSectionById({project, id: entity.section}));

  return (
    <div>
      <EntitiesHeader>
        <EntitiesHeaderPath
        entityType={getEntityTypeLabel(entity.entityType)}
        section={section ? section.logicalName : "No section"}>
          <Link href={`/${project}/pages/${page}`}>{entity.logicalName}</Link>
        </EntitiesHeaderPath>
        <EntitiesHeaderActions>
          <Button size="sm" variant="ghost" asChild>
            <Link href={`/${project}/pages/${page}/editor`}>Fields</Link>
          </Button>
          <Button size="sm">Save</Button>
        </EntitiesHeaderActions>
      </EntitiesHeader>

      {children}
    </div>
  );
}

const getEntityTypeLabel = (entityType: string) => {
  return `${entityType.charAt(0).toUpperCase()}${entityType.slice(1)}` as EntityTypes;
};
