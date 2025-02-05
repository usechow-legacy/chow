"use client";

import { addMedia } from "@/actions/media.actions";
import { CreateMediaInput, createMediaSchema } from "@chow/shared";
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
import React, { useState } from "react";
import { SubmitHandler, useForm, UseFormReturn } from "react-hook-form";

export default function UploadMediaForm() {
  const params = useParams<{ project: string }>();
  const [open, setOpen] = useState(false);

  const form = useForm<CreateMediaInput>({
    resolver: valibotResolver(createMediaSchema),
    defaultValues: {
      file: undefined,
      name: "",
      description: "",
    },
  });

  const handleSubmit: SubmitHandler<CreateMediaInput> = async (values) => {
    const body = new FormData();
    body.append("file", values.file);
    body.append("name", values.name);
    body.append("description", values.description || "");

    const response = await addMedia(params.project, body);
    console.log(response);

    if (!response.success) {
      toast.custom((t) => <ErrorSonner t={t} message="An error occured, try again later." />, {});
      return;
    }

    setOpen(false);
    toast.custom((t) => <SuccessSonner t={t} message="Media uploaded successfully." />, {});
  };

  return (
    <MediaDialog
      open={open}
      onOpenChange={(value) => {
        form.reset();
        setOpen(value);
      }}
    >
      <MediaDialogTrigger>
        <Button size="sm">
          <Upload className="-ms-1 opacity-60" strokeWidth={2} aria-hidden="true" />
          Upload
        </Button>
      </MediaDialogTrigger>
      <MediaDialogContent>
        <Form {...(form as any)}>
          <form onSubmit={form.handleSubmit(handleSubmit)}>
            <MediaDialogForm />
          </form>
        </Form>
      </MediaDialogContent>
    </MediaDialog>
  );
}
