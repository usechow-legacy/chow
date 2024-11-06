"use client";

import EntityTypes from "@/lib/types/entity-types";
import CreateEntityForm from "./create-entity-form";
import { PlusIcon, StackIcon } from "@radix-ui/react-icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import EntityInputs from "./entity-inputs";
import { useState } from "react";

type Props = { project: string; type: EntityTypes };

export default function EntityDialog({ project, type }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
      }}
    >
      <DialogTrigger>
        <PlusIcon className="text-dark-gray hover:text-white size-4" />
      </DialogTrigger>

      <DialogContent>
        <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-tertiary">
          <div className="flex items-center justify-center border border-tertiary rounded-md shadow-sm size-10">
            <StackIcon className="size-5" />
          </div>

          <div className="flex flex-col space-y-2">
            <DialogTitle>Add new model</DialogTitle>
            <DialogDescription>Create a new model and start adding new data</DialogDescription>
          </div>
        </DialogHeader>

        <CreateEntityForm closeDialog={() => setOpen(false)} project={project} type={type}>
          <EntityInputs />
        </CreateEntityForm>
      </DialogContent>
    </Dialog>
  );
}
