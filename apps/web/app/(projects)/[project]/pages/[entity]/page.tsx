import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@chow/shared";

type Props = {
  params: Promise<{ project: string; entity: string }>;
};

export default async function Page({ params }: Props) {
  const { project, entity: page } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.PAGES, project, entityName: page });

  return <div>{entity.logicalName}</div>;
}
