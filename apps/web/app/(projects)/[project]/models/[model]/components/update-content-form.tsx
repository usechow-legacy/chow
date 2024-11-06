"use client";

import { updateContent } from "@/actions/content.actions";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SheetFooter } from "@/components/ui/sheet";
import { useModelContext } from "@/contexts/model.context";
import { getContentValidator } from "@/lib/utils";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { StackIcon } from "@radix-ui/react-icons";
import { toast } from "sonner";
import FieldInput from "./field-input";
import Spinner from "@/components/ui/spinner";
import DeleteItemAlert from "./delete-item-alert";

export default function UpdateContentForm({ row }: { row: Record<string, unknown> }) {
  const context = useModelContext();

  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
  } = useHookFormAction(
    updateContent.bind(null, context.project!, context.model!.physicalName, row.id as number),
    valibotResolver(getContentValidator(context.model!.fields || [])),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: row,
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
    <Form {...form}>
      <form onSubmit={handleSubmitWithAction} className="flex flex-col h-full overflow-hidden">
        <ScrollArea className="flex flex-col flex-1 w-full px-4 overflow-hidden">
          <div>
            {context.model && context.model.fields && context.model.fields.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 pb-4 w-full">
                {context.model.fields?.map((field) => (
                  <FieldInput key={field.physicalName} form={form} current={field} row={row} />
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

        <SheetFooter className="px-4 py-4 border-t border-t-tertiary h-min">
          <DeleteItemAlert item={row} />

          <Button type="submit" disabled={isExecuting}>
            {isExecuting ? <Spinner /> : <span>Update</span>}
          </Button>
        </SheetFooter>
      </form>
    </Form>
  );
}
