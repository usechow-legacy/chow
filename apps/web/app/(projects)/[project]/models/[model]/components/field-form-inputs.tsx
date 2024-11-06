"use client";

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useFieldFormContext } from "@/contexts/field-form.context";
import { getValueSlug } from "@/lib/utils";
import AdvancedFields from "./advanced-fields";
import { FieldType } from "@/lib/enums/field-type.enum";

type Props = { fieldType: FieldType };

export default function FieldFormInputs({ fieldType }: Props) {
  const { form } = useFieldFormContext();

  if (!form) {
    throw new Error("Form cannot be null, make sure to use field form context correctly.");
  }

  return (
    <div className="p-4 space-y-4">
      <FormField
        control={form.control}
        name="logicalName"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Name</FormLabel>
            <FormControl>
              <Input placeholder="Name" className="w-full" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="physicalName"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Identifier</FormLabel>
            <FormControl>
              <Input
                placeholder="Identifier"
                className="w-full"
                {...field}
                onChange={(event) => field.onChange(getValueSlug(event.target.value))}
              />
            </FormControl>
            <FormDescription> Must be unique and cannot be changed</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="description"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Description</FormLabel>
            <FormControl>
              <Textarea placeholder="Description" className="w-full resize-none" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormMessage>{form.formState.errors.root?.message}</FormMessage>
      <AdvancedFields form={form} field={fieldType} />
    </div>
  );
}
