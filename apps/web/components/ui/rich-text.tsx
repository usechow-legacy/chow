import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ToolBar from "./toolbar";

export default function RichText({
  content,
  onChange,
  placeholder = "Write something... ",
}: {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder,
        emptyEditorClass: "is-editor-empty",
      }),
      Underline,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class: "min-h-32 p-4 pt-2 text-sm focus:ring-0 focus:outline-none rich-text",
      },
    },
    onCreate: ({ editor }) => {
      onChange(JSON.stringify(editor.getJSON()));
    },
    onUpdate: ({ editor }) => {
      onChange(JSON.stringify(editor.getJSON()));
    },
  });

  return (
    <div className="border border-tertiary rounded-md transition-colors">
      <ToolBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
