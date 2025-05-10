"use client";

import { deleteContentAction, updateContentAction } from "@/actions/content.actions";
import { Field, FieldType, getContentValidator } from "@chow/shared";
import { Button, ButtonWithLoader, ErrorSonner, Form, SuccessSonner, toast } from "@chow/ui";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { useParams, useRouter } from "next/navigation";
import ContentFormInput from "./content-form-input";
import { Trash2Icon } from "lucide-react";
import messages from "@/lib/constants/messages";
import { useActionState, useEffect, useTransition } from "react";

type Props = {
  fields: Array<Field>;
  item: { id: number } & Record<string, unknown>;
};

export default function UpdateContent({ fields, item }: Props) {
  const router = useRouter();
  const { project, entity } = useParams<{ project: string; entity: string }>();

  const displayValue = (field: Field) => {
    switch (field.type) {
      case FieldType.RICH_TEXT:
        return item[field.physicalName];
      case FieldType.HIDDEN_TEXT:
        return "";
      case FieldType.DATE:
        return new Date(item[field.physicalName] as string);
      case FieldType.DECIMAL_NUMBER:
        return Number.parseFloat(item[field.physicalName] as string).toFixed(2);
      case FieldType.MEDIA: {
        const selectedMedia = item[field.physicalName] as Array<{ id: number }>;

        return selectedMedia.map((media) => media.id).join(",");
      }
      default:
        return item[field.physicalName]?.toString() || "";
    }
  };
  const originalValue = fields.reduce((acc, field) => ({ ...acc, [field.physicalName]: displayValue(field) }), {});

  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
  } = useHookFormAction(
    updateContentAction.bind(null, project, entity, item.id, originalValue),
    valibotResolver(getContentValidator(fields)),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: originalValue,
      },
      actionProps: {
        onSuccess: () => {
          toast.custom((t) => <SuccessSonner t={t} message={"Entity updated successfully!"} />);
        },
        onError: (data) => {
          toast.custom((t) => (
            <ErrorSonner t={t} message={data.error.serverError?.message || "An error occured, try again later."} />
          ));
        },
      },
    },
  );

  const [state, action] = useActionState(deleteContentAction, null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (state?.errors.root) {
      toast.custom((t) => (
        <ErrorSonner t={t} message={messages.content.delete.error || "An error occured, try again later."} />
      ));
    }
  }, [state]);

  return (
    <Form {...(form as any)}>
      <form onSubmit={handleSubmitWithAction} className="flex flex-col h-full">
        <div className="grid grid-cols-2 gap-4 flex-1 w-2/3 mx-auto grid-flow-row auto-rows-min">
          {fields.map((field) => (
            <ContentFormInput key={field.id} field={field} />
          ))}
        </div>

        <div className="py-2 border-t border-border flex">
          <div className="mx-auto px-4 w-2/3 inline-flex items-center justify-between">
            <ButtonWithLoader
              size="sm"
              className="p-auto"
              variant="ghost"
              type="button"
              onClick={() => {
                const formData = new FormData();
                formData.append("id", String(item.id));
                formData.append("project", project);
                formData.append("entity", entity);

                startTransition(() => {
                  action(formData);
                });
              }}
              isPending={isPending}
            >
              <Trash2Icon className="h-4 w-4 text-destructive" />
            </ButtonWithLoader>

            <div className="inline-flex gap-2">
              <Button size="sm" variant="ghost" type="button" onClick={() => router.back()}>
                Cancel
              </Button>

              <ButtonWithLoader size="sm" type="submit" isPending={isExecuting}>
                Save
              </ButtonWithLoader>
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
}
