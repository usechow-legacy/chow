"use client";

import { updateFieldAction } from "@/actions/fields.actions";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { EntityTypes, Field, FieldType, updateFieldSchema } from "@chow/shared";
import { ErrorSonner, FieldDialog, FieldDialogContent, SuccessSonner, toast } from "@chow/ui";
import { useParams } from "next/navigation";
import { useState } from "react";

type Props = {
  children: React.ReactNode;
  entityType: EntityTypes;
  field: Field;
};

export default function UpdateFieldDialogForm({ children, entityType, field }: Props) {
  const params = useParams<{ project: string; entity: string }>();
  const [open, setOpen] = useState(false);

  const handleDialogClose = (value: boolean) => {
    if (!value) {
      resetFormAndAction();
    }
    setOpen(value);
  };

  const {
    form,
    handleSubmitWithAction,
    resetFormAndAction,
    action: { isPending },
  } = useHookFormAction(
    updateFieldAction.bind(null, params.project, entityType, params.entity, field.physicalName),
    valibotResolver(updateFieldSchema),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: {
          logicalName: field.logicalName,
          physicalName: field.physicalName,
          description: field.description || "",
          fieldType: String(field.type),
          placeholder: field.placeholder || "",
          required: field.required,
          isDecimal: field.type === FieldType.DECIMAL_NUMBER,
          hasMultipleValues: field.multipleValues,
        },
      },
      actionProps: {
        onSuccess: () => {
          toast.custom((t) => <SuccessSonner t={t} message="Field succcessfully created!" />, {});

          handleDialogClose(false);
        },
        onError: (data) => {
          console.log(data);
          toast.custom(
            (t) => (
              <ErrorSonner t={t} message={data.error.serverError?.message || "An error occured, try again later."} />
            ),
            {},
          );
        },
      },
    },
  );

  return (
    <FieldDialog open={open} onOpenChange={handleDialogClose}>
      <FieldDialogContent form={form as any} onSubmit={handleSubmitWithAction} isPending={isPending} isUpdate>
        <div>{children}</div>
      </FieldDialogContent>
    </FieldDialog>
  );
}
