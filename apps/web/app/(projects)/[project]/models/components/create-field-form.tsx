import { createFieldAction } from "@/actions/fields.actions";
import { Form } from "@/components/ui/form";
import FieldFormContextProvider from "@/contexts/field-form.context";
import { FieldType } from "@/lib/enums/field-type.enum";
import EntityTypes from "@/lib/types/entity-types";
import { createFieldSchema } from "@/schemas/field.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { useParams } from "next/navigation";
import { toast } from "sonner";

type Props = {
  children: React.ReactNode;
  entityType: EntityTypes;
  fieldType: FieldType;
  closeDialog: () => void;
};

export default function CreateFieldForm({ children, entityType, fieldType, closeDialog }: Props) {
  const params = useParams<{ project: string; model: string }>();

  const {
    form,
    action: { isExecuting, execute },
  } = useHookFormAction(
    createFieldAction.bind(null, params.project, entityType, params.model, fieldType),
    valibotResolver(createFieldSchema),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: {
          logicalName: "",
          physicalName: "",
          description: "",
          required: true,
          multipleValues: false,
        },
      },
      actionProps: {
        onSuccess: () => {
          closeDialog();
          toast.success("Field created!", { description: "A new field has been successfully created." });
        },
        onError: (data) => {
          toast.error("Failed to create field", { description: data.error.serverError?.message });
        },
      },
    },
  );

  return (
    <FieldFormContextProvider
      value={{
        form,
        isExecuting,
      }}
    >
      <Form {...form}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            execute(form.getValues());
          }}
        >
          {children}
        </form>
      </Form>
    </FieldFormContextProvider>
  );
}
