"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { fieldData, FieldType } from "@/lib/enums/field-type.enum";
import CreateFieldForm from "../../components/create-field-form";
import FieldFormInputs from "./field-form-inputs";
import FieldFormSubmit from "./field-form-submit";
import { useState } from "react";
import { Field } from "@/lib/entities/field.entity";
import UpdateFieldForm from "../../components/update-field-form";

type Props = {
  children: React.ReactNode;
  fieldType: FieldType;
  closeDialog?: () => void;
  field?: Field;
};

export default function FieldDialog({ children, fieldType, field = undefined, closeDialog }: Props) {
  const [open, setOpen] = useState(false);
  const isUpdate = field !== undefined;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>{children}</DialogTrigger>

      <DialogContent>
        <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-tertiary">
          <div className="flex items-center justify-center border border-tertiary rounded-md shadow-sm size-9">
            {fieldData[fieldType === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : fieldType].getIcon("size-5")}
          </div>

          <div>
            <DialogTitle>{`Add ${fieldData[
              fieldType === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : fieldType
            ].label.toLowerCase()} field`}</DialogTitle>
            <DialogDescription>Fill the form to add new field in this model</DialogDescription>
          </div>
        </DialogHeader>
        {isUpdate ? (
          <UpdateFieldForm
            entityType="models"
            field={field}
            closeDialog={() => {
              setOpen(false);
            }}
          >
            <FormContent fieldType={fieldType} fieldName={field.physicalName} />
          </UpdateFieldForm>
        ) : (
          <CreateFieldForm
            entityType="models"
            fieldType={fieldType}
            closeDialog={() => {
              if (closeDialog) {
                closeDialog();
              }
              setOpen(false);
            }}
          >
            <FormContent fieldType={fieldType} />
          </CreateFieldForm>
        )}
      </DialogContent>
    </Dialog>
  );
}

function FormContent({ fieldType, fieldName = undefined }: { fieldType: FieldType; fieldName?: string }) {
  return (
    <>
      <FieldFormInputs fieldType={fieldType} />
      <FieldFormSubmit fieldName={fieldName} />
    </>
  );
}
