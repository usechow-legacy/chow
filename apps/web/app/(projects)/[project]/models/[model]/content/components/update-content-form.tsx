"use client";

import { updateContent } from "@/actions/content.actions";
import { Form } from "@/components/ui/form";
import { useModelContext } from "@/contexts/model.context";
import { getContentValidator } from "@/lib/utils";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { toast } from "sonner";
import ContentFormContextProvider from "@/contexts/model-content.context";
import { Entity } from "@/lib/entities/entity.entity";

type Props = {
  children: React.ReactNode;
  entity: Entity;
  content: Record<string, unknown>;
};

export default function UpdateContentForm({ children, entity, content }: Props) {
  const context = useModelContext();

  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
  } = useHookFormAction(
    updateContent.bind(null, context.project!, context.model!.physicalName, entity.id),
    valibotResolver(getContentValidator(context.model!.fields || [])),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: content,
      },
      actionProps: {
        onExecute: (data) => {
          console.log({ message: "executed", data });
        },
        onSuccess: () => {
          toast.success("Item updated!", {
            description: `An item has been update in ${context.model!.logicalName.toLowerCase()}`,
          });
        },
        onError: (data) => {
          console.log({ message: "error", data });
          toast.error("Failed to update.", {
            description: "An error occurred, please try again later.",
          });
        },
      },
    },
  );

  return (
    <ContentFormContextProvider value={{ form, entity, content, isExecuting }}>
      <Form {...form}>
        <form onSubmit={handleSubmitWithAction}>{children}</form>
      </Form>
    </ContentFormContextProvider>
  );
}
