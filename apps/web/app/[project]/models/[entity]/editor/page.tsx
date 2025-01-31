import CreateFieldDialog from "@/components/fields/create-field-dialog";
import UpdateFieldDialogForm from "@/components/fields/update-field-dialog-form";
import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@chow/shared";
import { Editor, EditorContent, EditorHeader, FieldCard } from "@chow/ui";

type Props = {
  params: Promise<{ project: string; entity: string }>;
};

export default async function Page({ params }: Props) {
  const { project, entity: page } = await params;
  const entity = await getEntityByName({ type: EntityTypesEnum.MODELS, project, entityName: page });

  return (
    <main className="p-4 grid grid-cols-6">
      <Editor className="col-start-2 col-span-4">
        <EditorHeader>
          <CreateFieldDialog entityType={EntityTypesEnum.MODELS} />
        </EditorHeader>

        <EditorContent fields={entity.fields}>
          {entity.fields.map((field) => (
            <UpdateFieldDialogForm key={field.id} field={field} entityType={entity.entityType}>
              <FieldCard field={field} />
            </UpdateFieldDialogForm>
          ))}
        </EditorContent>
      </Editor>
    </main>
  );
}
