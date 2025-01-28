"use client";

import { useModelContext } from "@/contexts/model.context";
import { StackIcon } from "@radix-ui/react-icons";
import { DataTable } from "./data-table";

export default function ContentTable({ content = [] }: { content: Array<Record<string, unknown>> }) {
  const { model } = useModelContext();

  if (!model || !model.fields || model.fields.length < 1) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-full space-y-4">
        <div className="p-3 border border-tertiary rounded-lg">
          <StackIcon className="text-dark-gray size-8" />
        </div>

        <div className="flex flex-col items-center justify-center">
          <h2 className="font-medium">No fields found</h2>
          <p className="text-sm text-center text-dark-gray">
            Create a new one from the editor <br />
            clicking the &quot;Update Model&quot; button.
          </p>
        </div>
      </div>
    );
  }

  return <DataTable model={model} data={content} />;
}
