"use client";

import { deleteMediaAction, updateMediaAction } from "@/actions/media.actions";
import messages from "@/lib/constants/messages";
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
import { useActionState, useEffect, useState, useTransition } from "react";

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

  const [state, action] = useActionState(deleteMediaAction, null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (state?.errors.root) {
      toast.custom((t) => (
        <ErrorSonner t={t} message={messages.media.errors.delete || "An error occured, try again later."} />
      ));
    }
  }, [state]);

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
            <MediaDialogForm isExecuting={isPending} execute={() => {
              const formData = new FormData();
              formData.append("id", String(media.id));
              formData.append("project", params.project);

              startTransition(() => {
                action(formData);
              });
            }} />
          </form>
        </Form>
      </MediaDialogContent>
    </MediaDialog>
  );
}
