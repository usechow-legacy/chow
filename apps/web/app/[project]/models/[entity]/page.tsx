import ContentTableContent from "@/components/content/content-table";
import Pagination from "@/components/core/pagination";
import CreateFieldDialog from "@/components/fields/create-field";
import { readContent } from "@/lib/services/content.service";
import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@chow/shared";
import { Button, ContentTable, ScrollArea } from "@chow/ui";
import { LayersIcon, Plus, SettingsIcon } from "lucide-react";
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
    return (
      <div className="flex-1 flex flex-col justify-center items-center gap-4">
        <LayersIcon className="opacity-60 size-10" />

        <div className="flex flex-col items-center">
          <h1 className="font-medium">This model doesn't have any fields yet.</h1>
          <p className="text-muted-foreground">Add fields to start building your data structure</p>
        </div>

        <div className="inline-flex gap-2">
          <Button size="sm" variant="outline" asChild>
            <Link href={`/${project}/models/${model}/editor`}>
              <SettingsIcon className="-ms-1 opacity-60 size-3.5" aria-hidden="true" />
              Edit Model
            </Link>
          </Button>

          <CreateFieldDialog entityType={EntityTypesEnum.MODELS}>
            <Button size="sm">
              <Plus className="-ms-1 opacity-60 size-3.5" aria-hidden="true" />
              Add Field
            </Button>
          </CreateFieldDialog>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 min-h-0 relative">
        <div className="absolute inset-0 overflow-auto">
          <div className="border-b border-border min-w-full w-max">
            <ContentTable fields={entity.fields} items={items}>
              <ContentTableContent />
            </ContentTable>
          </div>
        </div>
      </div>

      <div className="border-t border-border inline-flex justify-end">
        <Pagination total={pagination.total} />
      </div>
    </div>
  );
}
