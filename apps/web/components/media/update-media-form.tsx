"use client";

import { updateMediaAction } from "@/actions/media.actions";
import { Media, updateMediaSchema } from "@chow/shared";
import {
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
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { useParams } from "next/navigation";
import { useState } from "react";

type Props = {
  media: Media;
  children: React.ReactNode;
};

export default function UpdateMediaForm({ media, children }: Props) {
  const params = useParams<{ project: string }>();
  const [open, setOpen] = useState(false);

  const { form, handleSubmitWithAction } = useHookFormAction(
    updateMediaAction.bind(null, params.project, media.id),
    valibotResolver(updateMediaSchema),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: {
          name: media.name || "",
          description: media.description || "",
        },
      },
      actionProps: {
        onSuccess: () => {
          setOpen(false);
          toast.custom((t) => <SuccessSonner t={t} message={"Media updated successfully!"} />);
        },
        onError: (data) => {
          toast.custom((t) => (
            <ErrorSonner t={t} message={data.error.serverError?.message || "An error occured, try again later."} />
          ));
        },
      },
    },
  );

  return (
    <MediaDialog
      media={media}
      open={open}
      onOpenChange={(value) => {
        form.reset();
        setOpen(value);
      }}
    >
      <MediaDialogTrigger>{children}</MediaDialogTrigger>
      <MediaDialogContent>
        <Form {...(form as any)}>
          <form onSubmit={handleSubmitWithAction}>
            <MediaDialogForm />
          </form>
        </Form>
      </MediaDialogContent>
    </MediaDialog>
  );
}
