"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { createEntitySchema, EntityTypes } from "@repo/shared";
import { CreateEntityDialog } from "@repo/ui";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { createEntityAction } from "@/actions/entities.actions";

type Props = {
  children: React.ReactNode;
  project: string;
  entityType: EntityTypes;
};

export default function CreateEntityDialogForm({ children, project, entityType }: Props) {
  const { form, handleSubmitWithAction } = useHookFormAction(
    createEntityAction.bind(null, project, entityType),
    valibotResolver(createEntitySchema),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: {
          logicalName: "",
          physicalName: "",
          description: undefined,
          section: "",
        },
      },
    },
  );

  return (
    <CreateEntityDialog form={form} onSubmit={handleSubmitWithAction}>
      {children}
    </CreateEntityDialog>
  );
}
