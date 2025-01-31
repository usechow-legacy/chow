"use client";

import { addMedia } from "@/actions/media.actions";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { createMediaSchema } from "@/schemas/media.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { CopyIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";
import Dropzone from "react-dropzone";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as v from "valibot";

export default function AddMediaForm({
  dialogState,
}: {
  dialogState: { open: boolean; setOpen: Dispatch<SetStateAction<boolean>> };
}) {
  const [isPending, setIsPending] = useState(false);
  const params = useParams<{ project: string }>();

  const form = useForm<v.InferInput<typeof createMediaSchema>>({
    resolver: valibotResolver(createMediaSchema),
    defaultValues: {
      file: undefined,
      name: "",
      description: "",
    },
  });

  async function onSubmit(values: v.InferInput<typeof createMediaSchema>) {
    setIsPending(true);
    const body = new FormData();
    body.append("file", values.file);
    body.append("name", values.name);
    body.append("description", values.description || "");

    const response = await addMedia(params.project, body);
    setIsPending(false);

    if (!response.success) {
      toast.error("Error occured", { description: "An error occurred while uploading media, please try again later." });
    }

    if (response.success) {
      form.reset();
      dialogState.setOpen(false);
      toast.success("Uploaded!", { description: "Your media has been uploaded successfully." });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="px-4 py-4 space-y-4">
          <div className="flex flex-col space-y-1">
            <Controller
              control={form.control}
              name="file"
              render={({ field }) => (
                <Dropzone onDrop={(acceptedFiles) => field.onChange(acceptedFiles[0])} multiple={false}>
                  {({ getRootProps, getInputProps }) => (
                    <section className="w-full aspect-video">
                      <div
                        {...getRootProps()}
                        className={cn(
                          "relative flex items-center justify-center w-full h-full border border-tertiary rounded-md cursor-pointer focus-within:ring-0",
                          field.value && "bg-secondary",
                        )}
                      >
                        <input {...getInputProps()} />

                        {field.value ? (
                          <Image
                            src={URL.createObjectURL(field.value)}
                            alt="Project Logo"
                            className="object-contain w-full h-full p-4"
                            fill
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center space-y-3 text-center">
                            <div className="p-3 border border-tertiary rounded-md w-min">
                              <CopyIcon className="text-dark-gray size-6" />
                            </div>

                            <div className="flex flex-col space-y-1">
                              <h2 className="text-xs font-medium">Choose a file or drag & drop it here</h2>
                              <p className="text-xs text-dark-gray">50 MB max file size</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </section>
                  )}
                </Dropzone>
              )}
            />

            {!!form.formState.errors.file?.message && <FormMessage>{form.formState.errors.file.message}</FormMessage>}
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
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>

          <Button type="submit" disabled={isPending}>
            {isPending ? <Spinner /> : <span>Upload</span>}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
