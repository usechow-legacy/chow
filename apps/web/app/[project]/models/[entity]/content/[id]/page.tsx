import UpdateContentForm from "@/components/content/update-content-form";
import { readContentById } from "@/lib/services/content.service";
import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@chow/shared";
import React from "react";

type Props = {
  params: Promise<{ project: string; entity: string; id: string }>;
};

export default async function Page({ params }: Props) {
  const { project, entity: entityName, id } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.MODELS, project, entityName });
  const item = await readContentById({
    entityType: EntityTypesEnum.MODELS,
    project,
    entity: entityName,
    id: Number(id),
  });

  return (
    <main className="h-full">
      <div className="flex flex-col gap-2 h-full pt-4">
        <div className="w-2/3 mx-auto">
          <h1 className="ui-font-medium">Fields</h1>
        </div>

        <UpdateContentForm fields={entity.fields} item={item} />
      </div>
    </main>
  );
}
