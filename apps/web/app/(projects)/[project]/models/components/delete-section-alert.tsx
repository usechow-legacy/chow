"use client";

import { deleteModel } from "@/actions/models.actions";
import { deleteSection } from "@/actions/sections.actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import { CheckIcon, TrashIcon } from "@radix-ui/react-icons";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteSectionAlert({ id }: { id: number }) {
  const params = useParams<{ project: string }>();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const router = useRouter();

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger className="p-1 hover:bg-gray-50 rounded">
        <TrashIcon className="size-3 opacity-0 group-hover:opacity-100 transition-opacity" />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Section?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. The selected section and all associated models will be permanently removed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Back</AlertDialogCancel>
          <AlertDialogAction
            className="flex flex-row space-x-1"
            onClick={async (event) => {
              event.preventDefault();
              setPending(true);
              await deleteSection(params.project, id);
              router.push(`/${params.project}/models`);
            }}
          >
            {pending ? <Spinner /> : <CheckIcon />}
            <span>Delete</span>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
