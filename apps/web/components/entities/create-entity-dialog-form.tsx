"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { createEntitySchema } from "@repo/shared";
import { CreateEntityDialog } from "@repo/ui";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { createEntityAction } from "@/actions/entities.actions";
import { EntityTypesEnum } from "@/lib/types/entity-types";

type Props = {
  children: React.ReactNode;
};

export default function CreateEntityDialogForm({ children }: Props) {
  const { form, handleSubmitWithAction } = useHookFormAction(
    createEntityAction.bind(null, "acme_project", EntityTypesEnum.PAGES),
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
