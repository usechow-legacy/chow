"use client";

import { deleteModel } from "@/actions/models.actions";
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

export default function DeleteModelAlert() {
  const params = useParams<{ project: string; model: string }>();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const router = useRouter();

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button size="sm" variant="destructive" className="space-x-1 bg-white hover:bg-error-50 text-error-600">
          <TrashIcon />
          <span>Delete Model</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Model?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. The selected model and all associated data will be permanently removed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Back</AlertDialogCancel>
          <AlertDialogAction
            className="flex flex-row space-x-1"
            onClick={async (event) => {
              event.preventDefault();
              setPending(true);
              await deleteModel(params.project, params.model);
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
