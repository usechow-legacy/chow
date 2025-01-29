import { readContent } from "@/lib/services/content.service";
import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@chow/shared";
import { ContentDataTable, ScrollArea, Pagination } from "@chow/ui";

type Props = {
  params: Promise<{ project: string; entity: string }>;
};

export default async function Page({ params }: Props) {
  const { project, entity: model } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.MODELS, project, entityName: model });
  const { items } = await readContent({
    entityType: EntityTypesEnum.MODELS,
    project,
    entity: model,
    pagination: { limit: 50, page: 1 },
  });

  if (entity.fields.length < 1) {
    return <div>Empty model</div>;
  }

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1">
        <ContentDataTable data={items} fields={entity.fields} />
      </ScrollArea>

      <div className="w-full border-t border-border inline-flex justify-end">
        <Pagination total={1000} />
      </div>
    </div>
  );
}
