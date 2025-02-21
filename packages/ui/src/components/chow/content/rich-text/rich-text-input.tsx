import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import { EditorProvider } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Toolbar from "./toolbar/toolbar";

const extensions = [
  StarterKit.configure({
    heading: {
      levels: [1, 2, 3],
    },
  }),
  Underline,
  TextAlign.configure({
    types: ["heading", "paragraph"],
    defaultAlignment: "left",
  }),
];

const content = "<h1>Hello World!</h1>";

export function RichTextInput() {
  return (
    <div className="ui-border ui-border-border ui-rounded-md ui-w-full ui-h-full">
      <EditorProvider
        extensions={extensions}
        content={content}
        slotBefore={<Toolbar />}
        injectCSS
        editorProps={{
          attributes: {
            class: "rich-text ui-p-4",
          },
        }}
      >
        {/* <BubbleMenu editor={null}>This is the bubble menu</BubbleMenu> */}
      </EditorProvider>
    </div>
  );
}
