"use client";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Field } from "@/lib/entities/field.entity";
import { getUUIDSlug, getValueSlug } from "@/lib/utils";
import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";

type Props = {
  form: UseFormReturn<Record<string, string | number>>;
  currentField: Field;
};

export default function UUIDField({ form, currentField }: Props) {
  const sourceValue = form.watch(currentField.sourceField);

  useEffect(() => {
    if (form && currentField) {
      form.setValue(currentField.physicalName, getUUIDSlug(sourceValue as string));
    }
  }, [form, currentField, sourceValue]);

  return (
    <FormField
      control={form.control}
      name={currentField.physicalName}
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            {currentField.logicalName} {currentField.required && <span className="text-dark-gray">*</span>}
          </FormLabel>

          <FormControl>
            <Input
              placeholder={currentField.placeholder || currentField.logicalName}
              {...field}
              onChange={(event) => field.onChange(getUUIDSlug(event.target.value))}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
