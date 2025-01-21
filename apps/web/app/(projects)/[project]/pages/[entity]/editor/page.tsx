import CreateFieldDialog from "@/components/fields/create-field-dialog";
import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@repo/shared";
import { Editor, EditorContent, EditorHeader } from "@repo/ui";

type Props = {
  params: Promise<{ project: string; entity: string }>;
};

export default async function Page({ params }: Props) {
  const { project, entity: page } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.PAGES, project, entityName: page });

  return (
    <main className="p-4 grid grid-cols-6">
      <Editor className="col-start-2 col-span-4">
        <EditorHeader>
          <CreateFieldDialog entityType={EntityTypesEnum.PAGES} />
        </EditorHeader>

        <EditorContent fields={entity.fields} />
      </Editor>
    </main>
  );
}
