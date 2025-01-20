import { Field } from "@repo/shared";
import { FieldCard } from "./field-card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { FieldDialog, FieldDialogContent } from "./field-dialog";

type EditorProps = {
  fields: Array<Field>;
} & React.ComponentProps<"section">;

export function Editor({ fields, className = "" }: EditorProps) {
  return (
    <section className={twMerge("ui-flex ui-flex-col ui-gap-2", className)}>
      <EditorHeader />

      <EditorContent fields={fields} />
    </section>
  );
}

export function EditorHeader() {
  return (
    <div className="ui-w-full ui-inline-flex ui-items-center ui-justify-between">
      <h1 className="ui-font-medium">Fields</h1>

      <FieldDialog>
        <FieldDialogContent>
          <Button size="icon" variant="ghost">
            <Plus />
          </Button>
        </FieldDialogContent>
      </FieldDialog>
    </div>
  );
}

type EditorContentProps = {
  fields: Array<Field>;
};

export function EditorContent({ fields }: EditorContentProps) {
  if (fields.length < 1) {
    return <EditorContentEmpty />;
  }

  return (
    <div className="ui-grid ui-grid-cols-2 ui-gap-2">
      {fields.map((field) => (
        <FieldCard key={field.id} field={field} />
      ))}
    </div>
  );
}

export function EditorContentEmpty() {
  return (
    <div className="ui-text-center ui-text-sm ui-text-muted-foreground">
      No fields found, create a new one.
    </div>
  );
}
