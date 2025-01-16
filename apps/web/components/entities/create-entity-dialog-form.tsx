"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { CreateEntityInput, createEntitySchema, EntityTypes } from "@repo/shared";
import { CreateEntityDialog, CreateEntityDialogContent, ErrorSonner, SuccessSonner } from "@repo/ui";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { createEntityAction } from "@/actions/entities.actions";
import { UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  children: React.ReactNode;
  project: string;
  entityType: EntityTypes;
};

export default function CreateEntityDialogForm({ children, project, entityType }: Props) {
  const router = useRouter();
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
      onSuccess: ({ data }) => {
        toast.custom((t) => <SuccessSonner t={t} message="Entity succcessfully created!" />, {});

        if (data) {
          router.push(`/${project}/${entityType}/${data.physicalName}`);
        }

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
  });

  return (
    <CreateEntityDialog open={open} onOpenChange={handleDialogClose}>
      <CreateEntityDialogContent
        form={form as unknown as UseFormReturn<CreateEntityInput>}
        onSubmit={handleSubmitWithAction}
        isPending={isPending}
      >
        {children}
      </CreateEntityDialogContent>
    </CreateEntityDialog>
  );
}
