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
import { Control } from "react-hook-form";

type Props = {
  control: Control;
  currentField: Field;
};

export function TextInput({ control, currentField }: Props) {
  return (
    <FormField
      control={control}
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
