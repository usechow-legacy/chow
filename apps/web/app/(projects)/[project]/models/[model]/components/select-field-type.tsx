"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MixIcon, PlusIcon } from "@radix-ui/react-icons";
import FieldCards from "./field-cards";
import { useState } from "react";

export default function SelectFieldType() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="flex flex-row space-x-1 justify-center items-center text-dark-gray hover:text-white hover:bg-secondary rounded py-1 px-1.5 cursor-pointer transition-colors">
        <PlusIcon className="size-3.5" />
        <p className="text-xs">New Field</p>
      </DialogTrigger>

      <DialogContent className="max-w-xl">
        <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-tertiary">
          <div className="flex items-center justify-center border border-tertiary rounded-md shadow-sm size-9">
            <MixIcon className="size-5" />
          </div>

          <div className="flex flex-col space-y-1">
            <DialogTitle>Select field type</DialogTitle>
            <DialogDescription>Select the type of the new field</DialogDescription>
          </div>
        </DialogHeader>

        <FieldCards closeDialog={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
