import ContentForm from "@/components/content/content-form";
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
    <main className="h-full">
      <div className="flex flex-col gap-2 h-full pt-4">
        <div className="w-2/3 mx-auto">
          <h1 className="ui-font-medium">Fields</h1>
        </div>

        <ContentForm fields={entity.fields} />
      </div>
    </main>
  );
}
