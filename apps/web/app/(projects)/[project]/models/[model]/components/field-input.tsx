import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import RichText from "@/components/ui/rich-text";
import { Field } from "@/lib/entities/field.entity";
import { Media } from "@/lib/entities/media.entity";
import { BooleanType, FieldType } from "@/lib/enums/field-type.enum";
import { UseFormReturn } from "react-hook-form";
import SelectMedia from "../../../components/select-media";
import BooleanField from "./boolean-field";
import DatePicker from "./date-picker";
import RelationCombobox from "./relation-combobox";
import UUIDField from "./field-input/uuid";

export default function FieldInput({
  form,
  current,
  row = {},
}: {
  form: UseFormReturn<Record<string, string | number>>;
  current: Field;
  row?: Record<string, unknown>;
}) {
  switch (current.type) {
    case FieldType.TEXT: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-dark-gray">*</span>}
              </FormLabel>

              <FormControl>
                <Input placeholder={current.placeholder || current.logicalName} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.RICH_TEXT: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem className="col-span-2">
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-dark-gray">*</span>}
              </FormLabel>
              <FormControl>
                <RichText
                  placeholder={current.placeholder || undefined}
                  content={field.value as string}
                  onChange={field.onChange}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.EMAIL: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-dark-gray">*</span>}
              </FormLabel>
              <FormControl>
                <Input placeholder={current.placeholder || current.logicalName} {...field} type="email" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.HIDDEN_TEXT: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-dark-gray">*</span>}
              </FormLabel>
              <FormControl>
                <Input placeholder={current.placeholder || current.logicalName} {...field} type="password" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.NUMBER:
    case FieldType.DECIMAL_NUMBER: {
      return (
        <FormField
          control={form.control}
          name={current.physicalName}
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {current.logicalName} {current.required && <span className="text-dark-gray">*</span>}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={current.placeholder || current.logicalName}
                  {...field}
                  value={
                    current.type == FieldType.DECIMAL_NUMBER ? Number.parseFloat(field.value as string) : field.value
                  }
                  type="number"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.BOOLEAN: {
      return (
        <BooleanField
          form={form}
          current={current}
          defaultValue={row && row[current.physicalName] ? BooleanType.TRUE : BooleanType.FALSE}
        />
      );
    }

    case FieldType.DATE: {
      return <DatePicker form={form} current={current} />;
    }

    case FieldType.MEDIA: {
      return (
        <SelectMedia
          current={current}
          defaultValue={
            row && (row[current.physicalName] as Array<Media>)
              ? (row[current.physicalName] as Array<Media>).map((media) => media.id)
              : []
          }
          onChange={(selected) => form.setValue(current.physicalName, selected.join(","))}
        />
      );
    }

    case FieldType.RELATION: {
      return <RelationCombobox form={form} current={current} defaultValue={getRelationValues(row, current)} />;
    }

    case FieldType.UUID: {
      return <UUIDField form={form} currentField={current} />;
    }

    default: {
      return null;
    }
  }
}

const getRelationValues = (row: Record<string, unknown>, field: Field): Array<{ id: number; label: string }> => {
  if (!row || !row[field.physicalName]) {
    return [];
  }
  const relationContent = row[field.physicalName] as { display_field: string; values: Array<Record<string, unknown>> };

  return relationContent.values.map((item) => ({
    id: item.id as number,
    label: item[relationContent.display_field] as string,
  }));
};
