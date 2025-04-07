import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Editor, useCurrentEditor } from "@tiptap/react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  ChevronDown,
  CornerUpLeftIcon,
  CornerUpRightIcon,
  Heading1,
  Heading2,
  Heading3,
  ItalicIcon,
  StrikethroughIcon,
  Text,
  Underline,
} from "lucide-react";
import { useEffect, useState } from "react";

enum marks {
  BOLD = "bold",
  ITALIC = "italic",
  UNDERLINE = "underline",
  STRIKE = "strike",
}

export default function Toolbar() {
  const { editor } = useCurrentEditor();

  return (
    <div className="ui:inline-flex ui:border-b ui:border-border ui:w-full ui:rounded-md ui:p-1 ui:gap-2">
      <TextMenu />

      <div className="ui:py-2">
        <Separator orientation="vertical" />
      </div>

      <ToggleGroup
        size="sm"
        type="multiple"
        value={Object.values(marks).filter((item) => editor?.isActive(item))}
        onValueChange={(value) => {
          const activeMarks = new Set(Object.values(value));
          Object.values(marks).forEach((mark) => {
            if (activeMarks.has(mark)) {
              editor?.chain().focus().setMark("underline").run();
              editor?.chain().focus().setMark(mark).run();
            } else {
              editor?.chain().focus().unsetMark(mark).run();
            }
          });
        }}
      >
        <ToggleGroupItem size="sm" value={marks.BOLD}>
          <Bold className="ui:size-4" />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value={marks.ITALIC}>
          <ItalicIcon className="ui:size-4" />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value={marks.UNDERLINE}>
          <Underline className="ui:size-4" />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value={marks.STRIKE}>
          <StrikethroughIcon className="ui:size-4" />
        </ToggleGroupItem>
      </ToggleGroup>

      <div className="ui:py-2">
        <Separator orientation="vertical" />
      </div>

      <ToggleGroup
        size="sm"
        type="single"
        value={getActiveTextAlign(editor!)}
        onValueChange={(value) =>
          editor?.chain().focus().setTextAlign(value).run()
        }
      >
        <ToggleGroupItem size="sm" value="left">
          <AlignLeft className="ui:size-4" />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value="center">
          <AlignCenter className="ui:size-4" />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value="right">
          <AlignRight className="ui:size-4" />
        </ToggleGroupItem>

        <ToggleGroupItem size="sm" value="justify">
          <AlignJustify className="ui:size-4" />
        </ToggleGroupItem>
      </ToggleGroup>

      <div className="ui:py-2">
        <Separator orientation="vertical" />
      </div>

      <div>
        <Button
          variant="ghost"
          size="icon"
          className="ui:h-8 ui:w-8"
          type="button"
          onClick={() => {
            editor?.chain().focus().undo().run();
          }}
          disabled={!editor?.can().chain().focus().undo().run()}
        >
          <CornerUpLeftIcon className="ui:size-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="ui:h-8 ui:w-8"
          type="button"
          onClick={() => {
            editor?.chain().focus().redo().run();
          }}
          disabled={!editor?.can().chain().focus().redo().run()}
        >
          <CornerUpRightIcon className="ui:size-4" />
        </Button>
      </div>
    </div>
  );
}

const textMenuOptions = [
  {
    id: 0,
    name: "Heading 1",
    value: "1",
    icon: <Heading1 size={16} />,
    onSelect: (editor: Editor) =>
      editor.chain().focus().toggleHeading({ level: 1 }).run(),
  },
  {
    id: 1,
    name: "Heading 2",
    value: "2",
    icon: <Heading2 size={16} />,
    onSelect: (editor: Editor) =>
      editor.chain().focus().toggleHeading({ level: 2 }).run(),
  },
  {
    id: 2,
    name: "Heading 3",
    value: "3",
    icon: <Heading3 size={16} />,
    onSelect: (editor: Editor) =>
      editor.chain().focus().toggleHeading({ level: 3 }).run(),
  },
  {
    id: 3,
    name: "Paragraph",
    value: "paragraph",
    icon: <Text size={16} />,
    onSelect: (editor: Editor) => editor.chain().focus().setParagraph().run(),
  },
];

function TextMenu() {
  const { editor } = useCurrentEditor();
  const [selected, setSelected] = useState(textMenuOptions[0]!);

  useEffect(() => {
    if (editor) {
      const found = textMenuOptions.find(
        (option) => option.value === getActiveHeading(editor),
      );

      if (found) {
        setSelected(found);
      }
    }
  }, [editor, editor?.state]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="ui:h-8 ui:w-36 ui:font-normal ui:focus-visible:bg-muted ui:focus-visible:ring-transparent"
        >
          <span className="ui:mr-2">{selected.icon}</span>
          {selected.name}
          <ChevronDown className="ui:ml-2 ui:h-4 ui:w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        loop
        onCloseAutoFocus={(e) => {
          e.preventDefault();
        }}
      >
        {textMenuOptions.map((option) => (
          <DropdownMenuItem
            key={option.value}
            className="ui:w-full ui:flex ui:items-center"
            onSelect={() => {
              setSelected(option);

              if (editor) {
                option.onSelect(editor);
              }
            }}
          >
            <span className="ui:mr-2">{option.icon}</span>
            {option.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function getActiveTextAlign(editor: Editor) {
  if (editor.isActive({ textAlign: "left" })) {
    return "left";
  }

  if (editor.isActive({ textAlign: "center" })) {
    return "center";
  }

  if (editor.isActive({ textAlign: "right" })) {
    return "right";
  }

  return "justify";
}

function getActiveHeading(editor: Editor) {
  if (editor.isActive("heading", { level: 1 })) {
    return "1";
  }

  if (editor.isActive("heading", { level: 2 })) {
    return "2";
  }

  if (editor.isActive("heading", { level: 3 })) {
    return "3";
  }

  return "paragraph";
}
