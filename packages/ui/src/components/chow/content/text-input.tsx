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
import { Label } from "@/components/ui/label";
import { Field, FieldType } from "@chow/shared";
import React from "react";
import { useFormContext } from "react-hook-form";

type Props = {
  currentField: Field;
};

const getInputType = (fieldType: FieldType): React.HTMLInputTypeAttribute => {
  switch (fieldType) {
    case FieldType.TEXT:
      return "text";

    case FieldType.EMAIL:
      return "email";

    case FieldType.NUMBER:
    case FieldType.DECIMAL_NUMBER:
      return "number";

    default:
      return "text";
  }
};

export function TextInput({ currentField }: Props) {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name={currentField.physicalName}
      render={({ field }) => (
        <FormItem>
          <div className="ui:flex ui:items-center ui:justify-between">
            <FormLabel>{currentField.logicalName}</FormLabel>

            {!currentField.required && (
              <Label className="ui:text-xs ui:text-muted-foreground">
                Optional
              </Label>
            )}
          </div>

          <FormControl>
            <Input
              placeholder={currentField.placeholder || currentField.logicalName}
              {...field}
              type={getInputType(currentField.type)}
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
