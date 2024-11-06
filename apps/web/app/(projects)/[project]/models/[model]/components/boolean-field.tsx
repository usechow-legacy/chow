"use client";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Field } from "@/lib/entities/field.entity";
import { BooleanType } from "@/lib/enums/field-type.enum";
import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";

export default function BooleanField({
  form,
  current,
  defaultValue = BooleanType.FALSE,
}: {
  form: UseFormReturn<Record<string, string | number>>;
  current: Field;
  defaultValue?: BooleanType;
}) {
  useEffect(() => {
    if (form) {
      form.setValue(current.physicalName, defaultValue);
    }
  }, [defaultValue]);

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
            <ToggleGroup
              type="single"
              defaultValue={defaultValue}
              variant="outline"
              onValueChange={(value) => field.onChange(value)}
            >
              <ToggleGroupItem value={BooleanType.FALSE} className="w-full">
                False
              </ToggleGroupItem>
              <ToggleGroupItem value={BooleanType.TRUE} className="w-full">
                True
              </ToggleGroupItem>
            </ToggleGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
