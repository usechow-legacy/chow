"use client";

import { createFieldAction } from "@/actions/fields.actions";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { createFieldSchema, EntityTypes, FieldType } from "@repo/shared";
import { Button, ErrorSonner, FieldDialog, FieldDialogContent, SuccessSonner } from "@repo/ui";
import { Plus } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  entityType: EntityTypes;
};

export default function CreateFieldDialog({ entityType }: Props) {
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
    createFieldAction.bind(null, params.project, entityType, params.entity, FieldType.TEXT),
    valibotResolver(createFieldSchema),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: {
          logicalName: "",
          physicalName: "",
          description: "",
          fieldType: String(FieldType.TEXT),
          placeholder: "",
          required: false,
          isDecimal: false,
          hasMultipleValues: false,
        },
      },
      actionProps: {
        onSuccess: ({ data }) => {
          toast.custom((t) => <SuccessSonner t={t} message="Field succcessfully created!" />, {});

          handleDialogClose(false);
        },
        onError: (data) => {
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
      <FieldDialogContent form={form} onSubmit={handleSubmitWithAction} isPending={isPending}>
        <Button size="icon" variant="ghost">
          <Plus />
        </Button>
      </FieldDialogContent>
    </FieldDialog>
  );
}
