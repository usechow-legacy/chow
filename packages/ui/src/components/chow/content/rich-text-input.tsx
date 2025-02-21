import { EditorProvider, BubbleMenu, useCurrentEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, ItalicIcon, StrikethroughIcon } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

const extensions = [StarterKit];

const content = "<p>Hello World!</p>";

export function RichTextInput() {
  return (
    <div className="ui-border ui-border-border ui-rounded-md ui-w-full ui-h-full">
      <EditorProvider
        extensions={extensions}
        content={content}
        slotBefore={<RichTextInputToolbar />}
        injectCSS
        editorProps={{
          attributes: {
            class: "ui-p-4",
          },
        }}
      >
        <BubbleMenu editor={null}>This is the bubble menu</BubbleMenu>
      </EditorProvider>
    </div>
  );
}

function RichTextInputToolbar() {
  const { editor } = useCurrentEditor();

  return (
    <div className="ui-inline-flex ui-py-1 ui-border-b ui-border-border ui-w-full ui-rounded-md ui-p-2">
      <Toggle
        size="sm"
        pressed={editor?.isActive("bold")}
        onPressedChange={() => editor?.chain().focus().toggleBold().run()}
      >
        <Bold />
      </Toggle>

      <Toggle
        size="sm"
        pressed={editor?.isActive("italic")}
        onPressedChange={() => {
          editor?.chain().focus().toggleItalic().run();
        }}
      >
        <ItalicIcon />
      </Toggle>

      <Toggle
        size="sm"
        pressed={editor?.isActive("strike")}
        onPressedChange={() => {
          editor?.chain().focus().toggleStrike().run();
        }}
      >
        <StrikethroughIcon />
      </Toggle>
    </div>
  );
}
