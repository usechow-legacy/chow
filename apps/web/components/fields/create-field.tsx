/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { createFieldAction } from "@/actions/fields.actions";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { createFieldSchema, EntityTypes, FieldType, RelationType } from "@chow/shared";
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
import { Plus } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { AdvancedOptions } from "./advanced-options";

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
          targetEntity: "",
          displayField: "",
          relationType: RelationType.ONE_TO_ONE,
        },
      },
      actionProps: {
        onExecute: (data) => {
          console.log(data);
        },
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
    <Dialog open={open} onOpenChange={handleDialogClose}>
      <DialogTrigger asChild>
        <Button size="icon" variant="ghost">
          <Plus className="size-4" />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create field</DialogTitle>
          <DialogDescription>Create a new field and start adding new data.</DialogDescription>
        </DialogHeader>

        <Form {...(form as any)}>
          <form onSubmit={handleSubmitWithAction} className="flex flex-col gap-4">
            <FieldForm isUpdate={false} />

            {String(fieldType) && <AdvancedOptions fieldType={Number(fieldType)} />}

            <FieldFormActions isPending={isPending} />
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
