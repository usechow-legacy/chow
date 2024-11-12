import { updateFieldAction } from "@/actions/fields.actions";
import { Form } from "@/components/ui/form";
import FieldFormContextProvider from "@/contexts/field-form.context";
import { Field } from "@/lib/entities/field.entity";
import EntityTypes, { EntityTypesEnum } from "@/lib/types/entity-types";
import { updateFieldSchema } from "@/schemas/field.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { useParams } from "next/navigation";
import { toast } from "sonner";

type Props = {
  children: React.ReactNode;
  closeDialog: () => void;
  entityType: EntityTypes;
  field: Field;
};

export default function UpdateFieldForm({ children, closeDialog, entityType, field }: Props) {
  const params = useParams<{ project: string; model: string }>();

  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
  } = useHookFormAction(
    updateFieldAction.bind(null, params.project, entityType, params.model, field.physicalName),
    valibotResolver(updateFieldSchema),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: {
          logicalName: field.logicalName,
          physicalName: field.physicalName,
          description: field.description,
          required: field.required,
          multipleValues: field.multipleValues,
          sourceField: field.sourceField,
        },
      },
      actionProps: {
        onSuccess: () => {
          closeDialog();
          toast.success("Field updated!", { description: "The field has been successfully updated." });
        },
        onError: (data) => {
          toast.error("Failed to update field", { description: data.error.serverError?.message });
        },
      },
    },
  );

  return (
    <FieldFormContextProvider value={{ form, isExecuting, isUpdate: true }}>
      <Form {...form}>
        <form onSubmit={handleSubmitWithAction}>{children}</form>
      </Form>
    </FieldFormContextProvider>
  );
}
