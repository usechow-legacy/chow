"use client";

import { SheetFooter } from "@/components/ui/sheet";
import DeleteItemAlert from "./delete-item-alert";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import { useContentFormContext } from "@/contexts/model-content.context";

export default function ContentFormFooter() {
  const context = useContentFormContext();

  if (!context || !context.form || !context.entity) {
    throw new Error("Context | Form | Entity cannot be null, make sure to use field form context correctly.");
  }

  return (
    <SheetFooter className="px-4 py-4 border-t border-t-tertiary h-min">
      <DeleteItemAlert item={context.content!} />

      <Button type="submit" disabled={context.isExecuting}>
        {context.isExecuting ? <Spinner /> : <span>Update</span>}
      </Button>
    </SheetFooter>
  );
}
