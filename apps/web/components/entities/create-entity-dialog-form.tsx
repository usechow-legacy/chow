"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { CreateEntityInput, createEntitySchema, EntityTypes } from "@repo/shared";
import { CreateEntityDialog, ErrorSonner } from "@repo/ui";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { createEntityAction } from "@/actions/entities.actions";
import { UseFormReturn } from "react-hook-form";
import { toast } from "sonner";

type Props = {
  children: React.ReactNode;
  project: string;
  entityType: EntityTypes;
};

export default function CreateEntityDialogForm({ children, project, entityType }: Props) {
  const {
    form,
    handleSubmitWithAction,
    action: { isPending },
  } = useHookFormAction(createEntityAction.bind(null, project, entityType), valibotResolver(createEntitySchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        logicalName: "",
        physicalName: "",
        description: "",
        section: "",
      },
    },
    actionProps: {
      onSuccess: (data) => {
        console.log(data);
      },
      onError: (data) => {
        toast.custom((t) => <ErrorSonner t={t} message={data.error.serverError?.message!} />, {});
      },
    },
  });

  return (
    <CreateEntityDialog
      form={form as unknown as UseFormReturn<CreateEntityInput>}
      onSubmit={handleSubmitWithAction}
      isPending={isPending}
    >
      {children}
    </CreateEntityDialog>
  );
}
