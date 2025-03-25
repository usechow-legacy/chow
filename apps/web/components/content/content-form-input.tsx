"use client";

import { getMedia } from "@/lib/services/media.service";
import { Field, FieldType } from "@chow/shared";
import { BooleanInput, DateInput, HiddenInput, MediaInput, RichTextInput, TextInput } from "@chow/ui";
import { useParams } from "next/navigation";

type Props = {
  field: Field;
};

export default function ContentFormInput({ field }: Props) {
  const params = useParams<{ project: string }>();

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
    case FieldType.RELATION:
    case FieldType.DECIMAL_NUMBER:
    case FieldType.UUID:
      return <TextInput currentField={field} />;

    case FieldType.MEDIA: {
      return <MediaInput project={params.project} currentField={field} getMedia={getMedia} />;
    }

    default:
      throw new Error(`Field type ${field.type} is not supported.`);
  }
}
