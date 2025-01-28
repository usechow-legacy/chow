import { readContent } from "@/lib/services/content.service";
import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@chow/shared";
import React from "react";

type Props = {
  params: Promise<{ project: string; entity: string }>;
};

export default async function Page({ params }: Props) {
  const { project, entity: model } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.MODELS, project, entityName: model });
  const { items } = await readContent({ entityType: EntityTypesEnum.MODELS, project, entity: model });

  if (entity.fields.length < 1) {
    return <div>Empty model</div>;
  }

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>{JSON.stringify(item)}</div>
      ))}
    </div>
  );
}
