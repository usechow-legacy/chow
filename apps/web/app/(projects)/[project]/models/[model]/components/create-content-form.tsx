"use client";

import { createContent } from "@/actions/content.actions";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SheetFooter } from "@/components/ui/sheet";
import Spinner from "@/components/ui/spinner";
import { useModelContext } from "@/contexts/model.context";
import { BooleanType, FieldType } from "@/lib/enums/field-type.enum";
import { getContentValidator } from "@/lib/utils";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { CheckIcon, StackIcon } from "@radix-ui/react-icons";
import { toast } from "sonner";
import FieldInput from "./field-input";
import { logger } from "@/lib/logger";

export default function CreateContentForm() {
  const context = useModelContext();

  const {
    form,
    handleSubmitWithAction,
    resetFormAndAction,
    action: { isExecuting },
  } = useHookFormAction(
    createContent.bind(null, context.project!, context.model!.physicalName),
    valibotResolver(getContentValidator(context.model!.fields || [])),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: context.model!.fields?.reduce(
          (acc, field) => {
            if (
              field.type === FieldType.TEXT ||
              field.type === FieldType.EMAIL ||
              field.type === FieldType.HIDDEN_TEXT ||
              field.type === FieldType.DATE ||
              field.type === FieldType.RICH_TEXT ||
              field.type === FieldType.MEDIA ||
              field.type === FieldType.RELATION
            ) {
              acc[field.physicalName as string] = "" as string;
            } else if (field.type === FieldType.NUMBER || field.type === FieldType.DECIMAL_NUMBER) {
              acc[field.physicalName as string] = 0;
            } else if (field.type === FieldType.BOOLEAN) {
              acc[field.physicalName as string] = BooleanType.FALSE;
            }

            return acc;
          },
          {} as Record<string, string | number>,
        ),
      },
      actionProps: {
        onSuccess: () => {
          resetFormAndAction();
          toast.success("Item added!", {
            description: `An item has been added in ${context.model!.logicalName.toLowerCase()}`,
          });
        },
        onError: (data) => {
          toast.error("Failed to add.", {
            description: "An error occurred, please try again later.",
          });
        },
      },
    },
  );

  return (
    <Form {...form}>
      <form onSubmit={handleSubmitWithAction} className="flex flex-col h-full overflow-hidden">
        <ScrollArea className="flex flex-col flex-1 w-full px-4 overflow-hidden items-center">
          <div>
            {context.model && context.model.fields && context.model.fields.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 pb-4 w-full">
                {context.model.fields?.map((field) => (
                  <FieldInput key={field.physicalName} form={form} current={field} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center w-full h-full space-y-4">
                <div className="p-3 border border-tertiary rounded-lg">
                  <StackIcon className="text-dark-gray size-4" />
                </div>

                <div className="flex flex-col items-center justify-center">
                  <h2 className="font-medium">No fields found</h2>
                  <p className="text-sm text-center text-dark-gray">Create a new one from the model editor.</p>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <SheetFooter className="p-4 border-t border-t-tertiary h-min">
          <Button variant="ghost">Cancel</Button>

          <Button type="submit" disabled={isExecuting}>
            {isExecuting ? <Spinner /> : <span>Save</span>}
          </Button>
        </SheetFooter>
      </form>
    </Form>
  );
}
