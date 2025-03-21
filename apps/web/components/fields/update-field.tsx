/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { updateFieldAction } from "@/actions/fields.actions";
import { EntityTypes, Field, FieldType, RelationType, updateFieldSchema } from "@chow/shared";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  ErrorSonner,
  FieldForm,
  FieldFormActions,
  Form,
  SuccessSonner,
  toast,
} from "@chow/ui";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { useParams } from "next/navigation";
import { useState } from "react";
import { AdvancedOptions } from "./advanced-options";

type Props = {
  children: React.ReactNode;
  entityType: EntityTypes;
  field: Field;
};

export default function UpdateField({ children, entityType, field }: Props) {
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
          targetEntity: String(field.target),
          displayField: String(field.displayField),
          relationType: field.relationType || undefined,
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
    <Dialog open={open} onOpenChange={handleDialogClose}>
      <DialogTrigger>{children}</DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create field</DialogTitle>
          <DialogDescription>Create a new field and start adding new data.</DialogDescription>
        </DialogHeader>

        <Form {...(form as any)}>
          <form onSubmit={handleSubmitWithAction} className="flex flex-col gap-4">
            <FieldForm isUpdate={true} />
            <AdvancedOptions fieldType={field.type} isUpdate />
            <FieldFormActions isPending={isPending} />
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
