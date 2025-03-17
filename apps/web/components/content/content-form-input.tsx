import { Field, FieldType } from "@chow/shared";
import { BooleanInput, DateInput, HiddenInput, RichTextInput, TextInput } from "@chow/ui";

type Props = {
  field: Field;
};

export default function ContentFormInput({ field }: Props) {
  switch (field.type) {
    case FieldType.TEXT:
      return <TextInput currentField={field} />;

    case FieldType.RICH_TEXT:
      return (
        <div className="col-span-2">
          <RichTextInput currentField={field} />
        </div>
      );

    case FieldType.EMAIL:
      return <TextInput currentField={field} />;

    case FieldType.HIDDEN_TEXT:
      return <HiddenInput currentField={field} />;

    case FieldType.BOOLEAN:
      return <BooleanInput currentField={field} />;

    case FieldType.DATE:
      return <DateInput currentField={field} />;

    case FieldType.NUMBER:
    case FieldType.MEDIA:
    case FieldType.RELATION:
    case FieldType.DECIMAL_NUMBER:
    case FieldType.UUID:
      return <TextInput currentField={field} />;

    default:
      throw new Error(`Field type ${field.type} is not supported.`);
  }
}
