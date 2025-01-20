import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@repo/shared";

type Props = {
  params: Promise<{ project: string; page: string }>;
};

export default async function Page({ params }: Props) {
  const { project, page } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.PAGES, project, entityName: page });

  return <div>{entity.logicalName}</div>;
}
