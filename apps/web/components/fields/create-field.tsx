"use client";

import { createFieldAction } from "@/actions/fields.actions";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { createFieldSchema, EntityTypes, FieldType } from "@chow/shared";
import {
  Dialog,
  Button,
  ErrorSonner,
  FieldDialog,
  FieldDialogContent,
  SuccessSonner,
  toast,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Form,
  FieldForm,
  FieldFormActions,
} from "@chow/ui";
import { Plus } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";

type Props = {
  entityType: EntityTypes;
};

export function CreateField({ entityType }: Props) {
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
    createFieldAction.bind(null, params.project, entityType, params.entity),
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
        onSuccess: () => {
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
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="ghost">
          <Plus />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create field</DialogTitle>
          <DialogDescription>Create a new field and start adding new data.</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmitWithAction} className="flex flex-col gap-4">
            <FieldForm isUpdate={false} />

            <FieldFormActions isPending={isPending} />
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );

  // return (
  //   <FieldDialog open={open} onOpenChange={handleDialogClose}>
  //     <FieldDialogContent form={form} onSubmit={handleSubmitWithAction} isPending={isPending}>
  //       <Button size="icon" variant="ghost">
  //         <Plus />
  //       </Button>
  //     </FieldDialogContent>
  //   </FieldDialog>
  // );
}
