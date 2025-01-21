import { FieldType } from "@repo/shared";
import {
  ArrowRightLeft,
  Calendar,
  CaseSensitive,
  Hash,
  Image,
  KeyRound,
  LetterText,
  Lock,
  Mail,
  ToggleRight,
} from "lucide-react";

export const fieldsData = [
  {
    id: FieldType.TEXT,
    label: "Text",
    description: "Single-line text field.",
    icon: CaseSensitive,
  },
  {
    id: FieldType.RICH_TEXT,
    label: "Rich Text",
    description: "WYSIWYG editor for rich text.",
    icon: LetterText,
  },
  {
    id: FieldType.EMAIL,
    label: "Email",
    description: "Email field with validation.",
    icon: Mail,
  },
  {
    id: FieldType.HIDDEN_TEXT,
    label: "Hidden Text",
    description: "Hidden text field.",
    icon: Lock,
  },
  {
    id: FieldType.NUMBER,
    label: "Number",
    description: "Number field.",
    icon: Hash,
  },
  {
    id: FieldType.DATE,
    label: "Date",
    description: "Formatted date field.",
    icon: Calendar,
  },
  {
    id: FieldType.MEDIA,
    label: "Media",
    description: "File upload field.",
    icon: Image,
  },
  {
    id: FieldType.RELATION,
    label: "Relation",
    description: "Relation across models.",
    icon: ArrowRightLeft,
  },
  {
    id: FieldType.BOOLEAN,
    label: "Boolean",
    description: "True/False values.",
    icon: ToggleRight,
  },
  {
    id: FieldType.UUID,
    label: "UUID",
    description: "IDs and slugs.",
    icon: KeyRound,
  },
];
