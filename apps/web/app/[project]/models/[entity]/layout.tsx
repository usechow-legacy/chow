import { getEntityByName } from "@/lib/services/entities.service";
import { getSectionById } from "@/lib/services/sections.service";
import { getEntityTypeLabel } from "@/lib/utils";
import { EntityTypesEnum } from "@chow/shared";
import { Button, EntitiesHeader, EntitiesHeaderActions, EntitiesHeaderPath } from "@chow/ui";
import { Plus, SettingsIcon } from "lucide-react";
import Link from "next/link";

type Props = {
  children: React.ReactNode;
  params: Promise<{ project: string; entity: string }>;
};

export default async function Layout({ children, params }: Props) {
  const { project, entity: model } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.MODELS, project, entityName: model });
  const section = entity.section && (await getSectionById({ project, id: entity.section }));

  return (
    <div className="flex flex-col h-full max-h-screen">
      <EntitiesHeader>
        <EntitiesHeaderPath
          entityType={getEntityTypeLabel(entity.entityType)}
          section={section ? section.logicalName : "No section"}
        >
          <Link href={`/${project}/models/${model}`}>{entity.logicalName}</Link>
        </EntitiesHeaderPath>

        <EntitiesHeaderActions>
          <Button size="sm" variant="outline" asChild>
            <Link href={`/${project}/models/${model}/editor`}>
              <SettingsIcon className="-ms-1 opacity-60 size-3.5" aria-hidden="true" />
              Edit Model
            </Link>
          </Button>

          <Button size="sm" asChild>
            <Link href={`/${project}/models/${model}/content`}>
              <Plus className="-ms-1 opacity-60 size-3.5" aria-hidden="true" />
              Add Item
            </Link>
          </Button>
        </EntitiesHeaderActions>
      </EntitiesHeader>

      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
    </div>
  );
}
