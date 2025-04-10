import CreateFieldDialog from "@/components/fields/create-field";
import UpdateField from "@/components/fields/update-field";
import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@chow/shared";
import { Button, Editor, EditorContent, EditorHeader, FieldCard } from "@chow/ui";
import { PlusIcon } from "lucide-react";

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
          <CreateFieldDialog entityType={EntityTypesEnum.PAGES}>
            <Button size="icon" variant="ghost">
              <PlusIcon className="size-4" />
            </Button>
          </CreateFieldDialog>
        </EditorHeader>

        <EditorContent fields={entity.fields}>
          {entity.fields.map((field) => (
            <UpdateField key={field.id} field={field} entityType={entity.entityType}>
              <FieldCard field={field} />
            </UpdateField>
          ))}
        </EditorContent>
      </Editor>
    </main>
  );
}
