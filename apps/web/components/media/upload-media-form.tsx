"use client";

import { revalidateCache } from "@/actions/actions";
import { uploadMedia } from "@/actions/media.actions";
import messages from "@/lib/constants/messages";
import { deleteMedia } from "@/lib/services/media.service";
import { UploadMediaInput, uploadMediaSchema } from "@chow/shared";
import {
  Button,
  ErrorSonner,
  Form,
  MediaDialog,
  MediaDialogContent,
  MediaDialogForm,
  MediaDialogTrigger,
  SuccessSonner,
  toast,
} from "@chow/ui";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { Upload } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

export default function UploadMediaForm() {
  const params = useParams<{ project: string }>();
  const [open, setOpen] = useState(false);

  const form = useForm<UploadMediaInput>({
    resolver: valibotResolver(uploadMediaSchema),
    defaultValues: {
      file: undefined,
      name: "",
      description: "",
    },
  });

  const handleSubmit: SubmitHandler<UploadMediaInput> = async (values) => {
    try {
      const { mediaId, uploadUrl } = await uploadMedia(params.project, {
        name: values.name,
        description: values.description,
        filename: values.file.name,
        size: values.file.size,
      });

      try {
        await fetch(uploadUrl, {
          method: "PUT",
          body: values.file,
          headers: {
            "Content-Type": values.file.type,
            "x-amz-acl": "public-read",
          },
        }).then((res) => {
          // 'fetch' doesn't throw exception when the response code isn't in the range 200-299 (e.g. 400)
          if (!res.ok) {
            throw new Error(`HTTP error! Status: ${res.status}`);
          }
        });
      } catch (error) {
        // If upload fails, remove the metadata from db
        await deleteMedia({ project: params.project, id: mediaId });
        throw error;
      }
      await revalidateCache("media");

      setOpen(false);
      toast.custom((t) => <SuccessSonner t={t} message={messages.media.uploaded} />, {});
    } catch (error) {
      console.log(error);
      toast.custom((t) => <ErrorSonner t={t} message={messages.media.errors.upload} />, {});
    }
  };

  return (
    <MediaDialog
      open={open}
      onOpenChange={(value) => {
        form.reset();
        setOpen(value);
      }}
    >
      <MediaDialogTrigger asChild>
        <Button size="sm">
          <Upload className="size-3 -ms-1 opacity-60" strokeWidth={2} aria-hidden="true" />
          Upload
        </Button>
      </MediaDialogTrigger>
      <MediaDialogContent>
        <Form {...(form as any)}>
          <form onSubmit={form.handleSubmit(handleSubmit)}>
            <MediaDialogForm isExecuting={false} execute={() => {}} />
          </form>
        </Form>
      </MediaDialogContent>
    </MediaDialog>
  );
}
