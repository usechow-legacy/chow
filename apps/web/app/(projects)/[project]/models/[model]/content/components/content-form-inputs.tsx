"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { useContentFormContext } from "@/contexts/model-content.context";
import FieldInput from "../../components/field-input";
import { StackIcon } from "@radix-ui/react-icons";

export default function ContentFormInputs() {
  const context = useContentFormContext();

  if (!context || !context.form || !context.entity) {
    throw new Error("Context | Form | Entity cannot be null, make sure to use field form context correctly.");
  }

  return (
    <ScrollArea className="flex flex-col flex-1 w-full px-4 overflow-hidden">
      <div>
        {context.entity && context.entity.fields && context.entity.fields.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 pb-4 w-full">
            {context.entity.fields?.map((field) => (
              <FieldInput key={field.physicalName} form={context.form!} current={field} row={context.content!} />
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
