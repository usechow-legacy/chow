import CreateContent from "@/components/content/create-content";
import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@chow/shared";

type Props = {
  params: Promise<{ project: string; entity: string }>;
};

export default async function Page({ params }: Props) {
  const { project, entity: entityName } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.MODELS, project, entityName });

  return (
    <main className="h-full">
      <div className="flex flex-col gap-8 h-full pt-4">
        <div className="w-2/3 mx-auto">
          <h1 className="font-medium text-lg">{entity.logicalName}</h1>

          <p className="text-muted-foreground">{entity.description || "Fill the form below to add new content."}</p>
        </div>

        <CreateContent fields={entity.fields} />
      </div>
    </main>
  );
}
