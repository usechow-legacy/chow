import ContentTableContent from "@/components/content/content-table";
import Pagination from "@/components/core/pagination";
import { readContent } from "@/lib/services/content.service";
import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@chow/shared";
import { ContentTable, ContentTableBody, ContentTableHeader, ContentTableRow, ScrollArea } from "@chow/ui";
import Link from "next/link";

type Props = {
  params: Promise<{ project: string; entity: string }>;
  searchParams: Promise<{ page?: string; limit?: string }>;
};

export default async function Page({ params, searchParams }: Props) {
  const { project, entity: model } = await params;
  const { page, limit } = await searchParams;

  const entity = await getEntityByName({ type: EntityTypesEnum.MODELS, project, entityName: model });
  const { items, pagination } = await readContent({
    entityType: EntityTypesEnum.MODELS,
    project,
    entity: model,
    pagination: { limit: Number(limit), page: Number(page) },
  });

  if (entity.fields.length < 1) {
    return <div>Empty model</div>;
  }

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1">
        <div className="border-b border-border">
          <ContentTable fields={entity.fields} items={items}>
            <ContentTableContent />
          </ContentTable>
        </div>
      </ScrollArea>

      <div className="w-full border-t border-border inline-flex justify-end">
        <Pagination total={pagination.total} />
      </div>
    </div>
  );
}
