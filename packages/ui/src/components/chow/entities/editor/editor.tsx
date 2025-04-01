import { Field } from "@chow/shared";
import { twMerge } from "tailwind-merge";

type EditorProps = {} & React.ComponentProps<"section">;

export function Editor({ children, className = "" }: EditorProps) {
  return (
    <section className={twMerge("ui:flex ui:flex-col ui:gap-2", className)}>
      {children}
    </section>
  );
}

type EditorHeaderProps = {
  children: React.ReactNode;
};

export function EditorHeader({ children }: EditorHeaderProps) {
  return (
    <div className="ui:w-full ui:inline-flex ui:items-center ui:justify-between">
      <h1 className="ui:font-medium">Fields</h1>

      {children}
    </div>
  );
}

type EditorContentProps = {
  fields: Array<Field>;
  children: React.ReactNode;
};

export function EditorContent({ fields, children }: EditorContentProps) {
  if (fields.length < 1) {
    return <EditorContentEmpty />;
  }

  return <div className="ui:grid ui:grid-cols-2 ui:gap-4">{children}</div>;
}

export function EditorContentEmpty() {
  return (
    <div className="ui:text-center ui:text-sm ui:text-muted-foreground">
      No fields found, create a new one.
    </div>
  );
}
