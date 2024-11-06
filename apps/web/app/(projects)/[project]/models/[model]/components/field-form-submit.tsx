"use client";

import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import Spinner from "@/components/ui/spinner";
import { useFieldFormContext } from "@/contexts/field-form.context";
import DeleteFieldAlert from "./delete-field-alert";

type Props = {
  fieldName?: string;
};

export default function FieldFormSubmit({ fieldName = undefined }: Props) {
  const { isExecuting, isUpdate } = useFieldFormContext();
  if (isUpdate && !fieldName) {
    throw new Error("Field name cannot be undefined if isUpdate is true.");
  }

  return (
    <DialogFooter className="p-4 border-t border-t-tertiary">
      {isUpdate ? (
        <>
          <DeleteFieldAlert field={fieldName!} />

          <Button type="submit" className="space-x-1" disabled={isExecuting}>
            {isExecuting ? <Spinner /> : <span>Update</span>}
          </Button>
        </>
      ) : (
        <>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>

          <Button type="submit" className="space-x-1" disabled={isExecuting}>
            {isExecuting ? <Spinner /> : <span>Create</span>}
          </Button>
        </>
      )}
    </DialogFooter>
  );
}
