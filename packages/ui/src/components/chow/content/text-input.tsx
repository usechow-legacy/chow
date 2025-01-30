"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Field } from "@chow/shared";
import { UseFormReturn } from "react-hook-form";

type Props = {
  form: UseFormReturn<Record<string, string>, any, undefined>;
  currentField: Field;
};

export function TextInput({ form, currentField }: Props) {
  console.log(form, currentField);

  return (
    <FormField
      control={form.control}
      name={currentField.physicalName}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{currentField.logicalName}</FormLabel>

          <FormControl>
            <Input
              placeholder={currentField.placeholder || currentField.logicalName}
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
