"use client";

import { useDebounce } from "@/lib/hooks/use-debounce";
import { readRelationContent } from "@/lib/services/content.service";
import { getMedia } from "@/lib/services/media.service";
import { Field, FieldType, RelationType } from "@chow/shared";
import { BooleanInput, DateInput, HiddenInput, MediaInput, RichTextInput, TextInput, Combobox } from "@chow/ui";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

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
    case FieldType.DECIMAL_NUMBER:
    case FieldType.UUID:
      return <TextInput currentField={field} />;

    case FieldType.MEDIA: {
      return <MediaInput project={params.project} currentField={field} getMedia={getMedia} />;
    }

    case FieldType.RELATION: {
      return <RelationInput currentField={field} />;
    }

    default:
      throw new Error(`Field type ${field.type} is not supported.`);
  }
}

function RelationInput({ currentField }: { currentField: Field }) {
  const [options, setOptions] = useState<Array<{ value: string; label: string }>>([]);
  const [value, setValue] = useState("");
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);
  const params = useParams<{ project: string; entity: string }>();
  const [isPending, setPending] = useState(false);

  const fetchContent = async (query: string) => {
    setPending(true);
    const fetchedOptions = await readRelationContent({
      project: params.project,
      entity: params.entity,
      field: currentField.physicalName,
      displayField: "sample_text",
      query: query,
    });

    setOptions(fetchedOptions.map((item) => ({ ...item, value: String(item.value) })));
    setPending(false);
  };

  useEffect(() => {
    if (params.project) {
      fetchContent("");
    }
  }, [params.project]);

  useEffect(() => {
    fetchContent(debouncedQuery);
  }, [debouncedQuery]);

  return (
    <Combobox
      options={options}
      value={value}
      onChange={setValue as any}
      onInputChange={(query) => {
        setQuery(query);
      }}
      placeholder={currentField.placeholder || undefined}
      multiple={currentField.relationType !== RelationType.ONE_TO_ONE}
      isPending={isPending}
    />
  );
}
