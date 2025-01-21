"use client";

import { createFieldAction } from "@/actions/fields.actions";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { createFieldSchema, EntityTypes, FieldType } from "@repo/shared";
import { Button, FieldDialog, FieldDialogContent } from "@repo/ui";
import { Plus } from "lucide-react";
import { useParams } from "next/navigation";

type Props = {
  entityType: EntityTypes;
};

export default function CreateFieldDialog({ entityType }: Props) {
  const params = useParams<{ project: string; entity: string }>();

  const { form, handleSubmitWithAction } = useHookFormAction(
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
    },
  );

  return (
    <FieldDialog>
      <FieldDialogContent form={form} onSubmit={handleSubmitWithAction}>
        <Button size="icon" variant="ghost">
          <Plus />
        </Button>
      </FieldDialogContent>
    </FieldDialog>
  );
}
