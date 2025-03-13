"use client";

import { createFieldAction } from "@/actions/fields.actions";
import { createFieldSchema, EntityTypes, FieldType } from "@chow/shared";
import {
  Button,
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
import { Plus } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { AdvancedOptions } from "./advances-options";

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

  const fieldType = form.watch("fieldType");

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

            {fieldType && !isNaN(Number(fieldType)) && <AdvancedOptions />}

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
