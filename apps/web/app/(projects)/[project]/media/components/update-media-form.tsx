"use client";

import { deleteMedia, updateMedia } from "@/actions/media.actions";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Media } from "@/lib/entities/media.entity";
import { updateMediaSchema } from "@/schemas/media.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { CheckIcon, TrashIcon } from "@radix-ui/react-icons";
import { useAction } from "next-safe-action/hooks";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Dispatch, SetStateAction } from "react";
import { toast } from "sonner";

export default function UpdateMediaForm({
  media,
  dialogState,
}: {
  media: Media;
  dialogState: { open: boolean; setOpen: Dispatch<SetStateAction<boolean>> };
}) {
  const params = useParams<{ project: string }>();

  const deleteMediaAction = useAction(deleteMedia.bind(null, params.project, media.id), {
    onSuccess: () => {
      toast.success("Deleted!", { description: "The media has been successfully deleted." });
      dialogState.setOpen(false);
    },
    onError: () => {
      toast.error("Error occured", {
        description: "An error occurred while deleting the media. Please try again.",
      });
    },
  });

  const {
    form,
    handleSubmitWithAction,
    resetFormAndAction,
    action: { isExecuting },
  } = useHookFormAction(updateMedia.bind(null, params.project, media.id), valibotResolver(updateMediaSchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        name: media.name,
        description: media.description,
      },
    },
    actionProps: {
      onSuccess: () => {
        toast.success("Media updated", { description: "The media has been successfully updated." });
        dialogState.setOpen(false);
        resetFormAndAction();
      },
      onError: (error) => {
        toast.error("Error occured", {
          description: "An error has occured while updating the media, please try again.",
        });
      },
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={handleSubmitWithAction}>
        <div className="px-4 py-4 space-y-4">
          <div className="relative flex items-center justify-center w-full h-full border border-tertiary rounded-lg aspect-video bg-secondary">
            <Image src={media.url} alt="Project Logo" className="object-contain w-full h-full p-4" fill />
          </div>

          <div className="flex flex-col space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                  <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="File name" {...field} />
                    </FormControl>
                  </div>
                  <FormMessage className="col-start-2" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
                  <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="File description" className="resize-none" {...field} />
                    </FormControl>
                  </div>

                  <FormMessage className="col-start-2" />
                </FormItem>
              )}
            />
          </div>
        </div>

        <DialogFooter className="p-4 border-t border-t-tertiary">
          <Button
            variant="destructive"
            type="button"
            disabled={deleteMediaAction.isExecuting}
            onClick={() => deleteMediaAction.execute()}
          >
            {deleteMediaAction.isExecuting ? <Spinner /> : <span>Delete Media</span>}
          </Button>

          <Button type="submit" disabled={isExecuting}>
            {isExecuting ? <Spinner /> : <span>Update</span>}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
