import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorProvider, useCurrentEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useFormContext } from "react-hook-form";
import Toolbar from "./toolbar/toolbar";
import { Field } from "@chow/shared";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui";
import { cn } from "@/lib/utils";

type Props = {
  currentField: Field;
};

const extensions = [
  StarterKit.configure({
    heading: {
      levels: [1, 2, 3],
    },
  }),
  Placeholder.configure({
    placeholder: "Start typing...",
  }),
  Underline,
  TextAlign.configure({
    types: ["heading", "paragraph"],
    defaultAlignment: "left",
  }),
];

export function RichTextInput({ currentField }: Props) {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name={currentField.physicalName}
      render={({ field }) => (
        <FormItem>
          <div className="ui:mb-2 ui:flex ui:items-center ui:justify-between ui:gap-1">
            <FormLabel>{currentField.logicalName}</FormLabel>

            {!currentField.required && (
              <span className="ui:text-xs ui:text-muted-foreground">
                Optional
              </span>
            )}
          </div>

          <FormControl>
            <div
              className={cn(
                "ui:border ui:border-input ui:bg-transparent ui:text-base ui:shadow-sm ui:transition-colors ui:rounded-md ui:w-full ui:has-focus:ring-1 ui:has-focus:ring-ring ui:disabled:cursor-not-allowed ui:disabled:opacity-50 ui:md:text-sm",
                "ui:has-focus:border-ring ui:has-focus:ring-ring/50 ui:has-focus:ring-[3px] ui:min-h-64",
              )}
            >
              <EditorProvider
                extensions={extensions}
                content={field.value || {}}
                slotBefore={<Toolbar />}
                injectCSS
                onUpdate={(event) =>
                  form.setValue(
                    currentField.physicalName,
                    event.editor.getJSON(),
                  )
                }
                immediatelyRender={false}
                editorProps={{
                  attributes: {
                    class:
                      "rich-text ui:p-4 ui:min-h-64 ui:focus:outline-hidden ui:max-h-96 ui:overflow-scroll no-scrollbar",
                  },
                }}
              ></EditorProvider>
            </div>
          </FormControl>

          {currentField.description && (
            <FormDescription>{currentField.description}</FormDescription>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
