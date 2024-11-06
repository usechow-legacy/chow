import {
  CalendarIcon,
  CheckboxIcon,
  EnvelopeOpenIcon,
  FontRomanIcon,
  ImageIcon,
  LockClosedIcon,
  SlashIcon,
  TextAlignLeftIcon,
  TextIcon,
  WidthIcon,
} from "@radix-ui/react-icons";

export enum FieldType {
  TEXT = 0,
  RICH_TEXT = 1,
  EMAIL = 2,
  HIDDEN_TEXT = 3,
  NUMBER = 4,
  DATE = 5,
  MEDIA = 6,
  RELATION = 7,
  DECIMAL_NUMBER = 8,
  BOOLEAN = 9,
  UUID = 10,
}

export enum BooleanType {
  FALSE = "false",
  TRUE = "true",
}

type FieldTypeItem = {
  id: FieldType;
  label: string;
  description: string;
  getIcon: (className?: string) => React.ReactNode;
};

export const fieldData: Record<number, FieldTypeItem> = {
  [FieldType.TEXT]: {
    id: FieldType.TEXT,
    label: "Text",
    description: "Single-line text field.",
    getIcon: (className) => <TextIcon className={className} />,
  },
  [FieldType.RICH_TEXT]: {
    id: FieldType.RICH_TEXT,
    label: "Rich Text",
    description: "WYSIWYG editor for rich text.",
    getIcon: (className) => <TextAlignLeftIcon className={className} />,
  },
  [FieldType.EMAIL]: {
    id: FieldType.EMAIL,
    label: "Email",
    description: "Email field with validation.",
    getIcon: (className) => <EnvelopeOpenIcon className={className} />,
  },
  [FieldType.HIDDEN_TEXT]: {
    id: FieldType.HIDDEN_TEXT,
    label: "Hidden Text",
    description: "Hidden text field.",
    getIcon: (className) => <LockClosedIcon className={className} />,
  },
  [FieldType.NUMBER]: {
    id: FieldType.NUMBER,
    label: "Number",
    description: "Number field.",
    getIcon: (className) => <FontRomanIcon className={className} />,
  },
  [FieldType.DATE]: {
    id: FieldType.DATE,
    label: "Date",
    description: "Formatted date field.",
    getIcon: (className) => <CalendarIcon className={className} />,
  },
  [FieldType.MEDIA]: {
    id: FieldType.MEDIA,
    label: "Media",
    description: "File upload field.",
    getIcon: (className) => <ImageIcon className={className} />,
  },
  [FieldType.RELATION]: {
    id: FieldType.RELATION,
    label: "Relation",
    description: "Relation across models.",
    getIcon: (className) => <WidthIcon className={className} />,
  },
  [FieldType.BOOLEAN]: {
    id: FieldType.BOOLEAN,
    label: "Boolean",
    description: "True/False values.",
    getIcon: (className) => <CheckboxIcon className={className} />,
  },
  [FieldType.UUID]: {
    id: FieldType.UUID,
    label: "UUID",
    description: "IDs and slugs.",
    getIcon: (className) => <SlashIcon className={className} />,
  },
};
