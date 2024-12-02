import { readContent } from "@/lib/services/content.service";
import { EntityTypesEnum } from "@/lib/types/entity-types";
import ContentTable from "./components/content-table";

export default async function Page({
  params,
  searchParams: { page = "0", limit = "20" },
}: {
  params: { project: string; model: string };
  searchParams: { page: string; limit: string };
}) {
  const content = await readContent({
    project: params.project,
    entityType: EntityTypesEnum.MODELS,
    entity: params.model,
    pagination: { page, limit },
  });

  return <ContentTable content={content.data || []} />;
}
