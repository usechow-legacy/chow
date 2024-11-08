"use client";

import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Cross2Icon } from "@radix-ui/react-icons";
import dayjs from "dayjs";
import React, { useState } from "react";
import CreateContentForm from "./create-content-form";
import UpdateContentForm from "./update-content-form";
import { Entity } from "@/lib/entities/entity.entity";
import ContentFormInputs from "./content-form-inputs";
import ContentFormFooter from "./content-form-footer";

export default function ContentSheet({
  children,
  model,
  content = undefined,
}: {
  children: React.ReactNode;
  model: Entity;
  content?: Record<string, unknown>;
}) {
  const [open, setOpen] = useState(false);
  const isUpdate = !!content;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader className="py-4 px-4 space-y-0.5 flex flex-col items-center border-b border-b-tertiary">
          <div className="flex flex-row space-x-0 space-y-0 items-center justify-between w-full">
            <SheetTitle>{isUpdate ? "Update item" : "Add item"}</SheetTitle>

            <SheetClose className="m-0 focus:ring-0 focus-within:ring-0">
              <Cross2Icon className="size-4 m-0" />
            </SheetClose>
          </div>
          {model.description && (
            <SheetDescription className="text-dark-gray w-full">
              Update your model&apos;s information and fields.
            </SheetDescription>
          )}
        </SheetHeader>

        <div className="flex flex-col w-full space-y-4 text-sm text-dark-gray p-4">
          {isUpdate && (
            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p className="text-dark-gray">ID</p>
              <h2 className="font-medium text-dark-gray">{content.id as number}</h2>
            </div>
          )}

          {/* <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p className="text-dark-gray">Published</p>
              <h2 className="font-medium text-dark-gray">
                <Switch />
              </h2>
            </div> */}

          <div className="grid grid-cols-[128px_1fr] w-full h-6">
            <p>Updated At</p>
            <h2>
              {dayjs(content ? new Date(content.updated_at as string) : Date.now()).format("HH:mm, ddd DD, MMMM")}
            </h2>
          </div>

          <div className="grid grid-cols-[128px_1fr] w-full h-6">
            <p>Created At</p>
            <h2>
              {dayjs(content ? new Date(content.created_at as string) : Date.now()).format("HH:mm, ddd DD, MMMM")}
            </h2>
          </div>
        </div>

        <Separator />

        <div className="flex flex-row items-center justify-between w-full p-4">
          <h3 className="text-xs font-semibold">Fields</h3>
        </div>

        {content ? (
          <UpdateContentForm closeSheet={() => setOpen(false)} entity={model} content={content}>
            <FormContent />
          </UpdateContentForm>
        ) : (
          <CreateContentForm closeSheet={() => setOpen(false)} entity={model}>
            <FormContent />
          </CreateContentForm>
        )}
      </SheetContent>
    </Sheet>
  );
}

function FormContent() {
  return (
    <>
      <ContentFormInputs />
      <ContentFormFooter />
    </>
  );
}
