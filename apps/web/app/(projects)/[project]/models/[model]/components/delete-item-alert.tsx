"use client";

import { deleteContent } from "@/actions/content.actions";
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
import { useAction } from "next-safe-action/hooks";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function DeleteItemAlert({
  disabled = false,
  item,
}: {
  disabled?: boolean;
  item: Record<string, unknown>;
}) {
  const params = useParams<{ project: string; model: string }>();
  const [open, setOpen] = useState(false);

  const { execute, isExecuting } = useAction(deleteContent.bind(null, params.project, params.model), {
    onSuccess: () => {
      toast.success("Item deleted", { description: "The item has been successfully deleted." });
      setOpen(false);
    },
    onError: () => {
      toast.error("Error occured", {
        description: "An error occurred while deleting the item. Please try again later.",
      });
    },
  });

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" disabled={disabled}>
          <span>Delete</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Item?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. The selected item will be permanently removed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Back</AlertDialogCancel>

          <AlertDialogAction
            type="button"
            disabled={isExecuting}
            onClick={(event) => {
              event.preventDefault();
              execute({ id: item.id as number });
            }}
          >
            {isExecuting ? <Spinner /> : <span>Delete</span>}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
