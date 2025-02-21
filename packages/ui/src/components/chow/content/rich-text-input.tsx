import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { BubbleMenu, EditorProvider, useCurrentEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  ItalicIcon,
  StrikethroughIcon,
} from "lucide-react";

const extensions = [
  StarterKit.configure({
    heading: {
      levels: [1, 2, 3],
    },
  }),
  TextAlign.configure({
    types: ["heading", "paragraph"],
    defaultAlignment: "left",
  }),
];

const content = "<h1>Hello World!</h1>";
enum marks {
  BOLD = "bold",
  ITALIC = "italic",
  STRIKE = "strike",
}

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
            class: "rich-text ui-p-4",
          },
        }}
      >
        {/* <BubbleMenu editor={null}>This is the bubble menu</BubbleMenu> */}
      </EditorProvider>
    </div>
  );
}

function RichTextInputToolbar() {
  const { editor } = useCurrentEditor();

  return (
    <div className="ui-inline-flex ui-py-1 ui-border-b ui-border-border ui-w-full ui-rounded-md ui-p-2 ui-gap-2">
      <ToggleGroup
        size="sm"
        type="multiple"
        onValueChange={(value) => {
          const activeMarks = new Set(Object.values(value));
          Object.values(marks).forEach((mark) => {
            if (activeMarks.has(mark)) {
              editor?.chain().focus().setMark(mark).run();
            } else {
              editor?.chain().focus().unsetMark(mark).run();
            }
          });
        }}
      >
        <ToggleGroupItem size="sm" value={marks.BOLD}>
          <Bold />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value="italic">
          <ItalicIcon />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value="strike">
          <StrikethroughIcon />
        </ToggleGroupItem>
      </ToggleGroup>

      <div className="ui-py-2">
        <Separator orientation="vertical" />
      </div>

      <ToggleGroup
        size="sm"
        type="single"
        onValueChange={(value) =>
          editor?.chain().focus().setTextAlign(value).run()
        }
      >
        <ToggleGroupItem size="sm" value="left">
          <AlignLeft />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value="center">
          <AlignCenter />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value="right">
          <AlignRight />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value="justify">
          <AlignJustify />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
