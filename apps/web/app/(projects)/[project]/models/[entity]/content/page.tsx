import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@chow/shared";
import React from "react";

type Props = {
  params: Promise<{ project: string; entity: string }>;
};

export default async function Page({ params }: Props) {
  const { project, entity: model } = await params;

  const entity = await getEntityByName({ type: EntityTypesEnum.MODELS, project, entityName: model });

  return (
    <main className="p-4 grid grid-cols-6">
      <div className="col-start-2 col-span-4 flex flex-col gap-2">
        <h1 className="ui-font-medium">Fields</h1>

        <div className="grid grid-cols-2 gap-4">
          {entity.fields.map((field) => (
            <div key={field.id}>{field.logicalName}</div>
          ))}
        </div>
      </div>
    </main>
  );
}
