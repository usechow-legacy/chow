import { createContentAction } from "@/actions/content.actions";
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
  closeSheet: () => void;
};

export default function CreateContentForm({ children, entity, closeSheet }: Props) {
  const context = useModelContext();

  const {
    form,
    handleSubmitWithAction,
    resetFormAndAction,
    action: { isExecuting },
  } = useHookFormAction(
    createContentAction.bind(null, context.project!, context.model!.physicalName),
    valibotResolver(getContentValidator(context.model!.fields || [])),
    {
      formProps: {
        mode: "onSubmit",
      },
      actionProps: {
        onSuccess: () => {
          resetFormAndAction();
          closeSheet();
          toast.success("Item added!", {
            description: `An item has been added in ${context.model!.logicalName.toLowerCase()}`,
          });
        },
        onError: (data) => {
          toast.error("Failed to create content", { description: data.error.serverError?.message });
        },
      },
    },
  );

  return (
    <ContentFormContextProvider value={{ form, entity, content: null, isExecuting }}>
      <Form {...form}>
        <form onSubmit={handleSubmitWithAction}>{children}</form>
      </Form>
    </ContentFormContextProvider>
  );
}
