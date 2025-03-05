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
          <div className="ui-mb-2 ui-flex ui-items-center ui-justify-between ui-gap-1">
            <FormLabel>{currentField.logicalName}</FormLabel>

            {!currentField.required && (
              <span className="ui-text-xs ui-text-muted-foreground">
                Optional
              </span>
            )}
          </div>

          <FormControl>
            <div className="ui-border ui-border-input ui-bg-transparent ui-text-base ui-shadow-sm ui-transition-colors ui-rounded-md ui-w-full has-[:focus]:ui-ring-1 has-[:focus]:ui-ring-ring disabled:ui-cursor-not-allowed disabled:ui-opacity-50 md:ui-text-sm">
              <EditorProvider
                extensions={extensions}
                content={field.value || {}}
                slotBefore={<Toolbar />}
                injectCSS
                immediatelyRender={false}
                editorProps={{
                  attributes: {
                    class: "rich-text ui-p-4 ui-h-40 focus:ui-outline-none",
                  },
                }}
              >
                {/* <BubbleMenu editor={null}>This is the bubble menu</BubbleMenu> */}
              </EditorProvider>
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

function EditorContent() {
  const { editor } = useCurrentEditor();
  const form = useFormContext();

  if (editor === null) {
    throw new Error("EditorContent must be under a editor provider component.");
  }

  editor.on("update", () => {
    form.setValue("content", editor.getJSON());
  });

  return null;
}
