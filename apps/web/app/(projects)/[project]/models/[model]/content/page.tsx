import { readContent } from "@/lib/services/content.service";
import { EntityTypesEnum } from "@/lib/types/entity-types";
import ContentTable from "./components/content-table";

export default async function Page(props: {
  params: Promise<{ project: string; model: string }>;
  searchParams: Promise<{ page: string; limit: string }>;
}) {
  const searchParams = await props.searchParams;

  const { page = "0", limit = "20" } = searchParams;

  const params = await props.params;
  const content = await readContent({
    project: params.project,
    entityType: EntityTypesEnum.MODELS,
    entity: params.model,
    pagination: { page, limit },
  });

  return <ContentTable content={content.data || []} />;
}
