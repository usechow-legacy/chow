"use client";

import {
  FormControl,
  FormDescription,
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
          <div className="ui-mb-2 ui-flex ui-items-center ui-justify-between ui-gap-1">
            <FormLabel>{currentField.logicalName}</FormLabel>

            {!currentField.required && (
              <span className="ui-text-xs ui-text-muted-foreground">
                Optional
              </span>
            )}
          </div>

          <FormControl>
            <Input
              placeholder={currentField.placeholder || currentField.logicalName}
              {...field}
            />
          </FormControl>

          {currentField.description && (
            <FormDescription>{currentField.description}</FormDescription>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
