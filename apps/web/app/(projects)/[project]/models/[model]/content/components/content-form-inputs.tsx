"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { useModelContext } from "@/contexts/model.context";

type Props = {};

export default function ContentFormInputs({}: Props) {
  const context = useModelContext();

  return (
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
  );
}
