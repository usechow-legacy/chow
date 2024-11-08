import { updateContentAction } from "@/actions/content.actions";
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
  closeSheet: () => void;
  entity: Entity;
  content: Record<string, unknown>;
};

export default function UpdateContentForm({ children, closeSheet, entity, content }: Props) {
  const context = useModelContext();

  const {
    form,
    handleSubmitWithAction,
    resetFormAndAction,
    action: { isExecuting },
  } = useHookFormAction(
    updateContentAction.bind(null, context.project!, context.model!.physicalName, (content as { id: number }).id),
    valibotResolver(getContentValidator(context.model!.fields || [])),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: content,
      },
      actionProps: {
        onSuccess: () => {
          resetFormAndAction();
          closeSheet();
          toast.success("Item updated!", {
            description: `An item has been update in ${context.model!.logicalName.toLowerCase()}`,
          });
        },
        onError: (data) => {
          toast.error("Failed to create content", { description: data.error.serverError?.message });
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
