import UpdateContent from "@/components/content/update-content";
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
      <div className="flex flex-col gap-8 h-full pt-4">
        <div className="w-2/3 mx-auto">
          <h1 className="font-medium text-lg">{entity.logicalName}</h1>

          <p className="text-muted-foreground">{entity.description || "Fill the form below to add new content."}</p>
        </div>

        <UpdateContent fields={entity.fields} item={item} />
      </div>
    </main>
  );
}
