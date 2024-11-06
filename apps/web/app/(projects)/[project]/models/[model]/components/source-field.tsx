"use client";

import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import Spinner from "@/components/ui/spinner";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { UseFormReturn, Field } from "react-hook-form";
import { useEffect, useState } from "react";
import { getModelByPhysicalName } from "@/actions/models.actions";
import { FieldType } from "@/lib/enums/field-type.enum";
import { Field as FieldMetadata } from "@/lib/entities/field.entity";
import { Input } from "@/components/ui/input";

type Props = {
  params: { project: string; model: string };
  form: UseFormReturn<Record<string, string | number>>;
  isUpdate: boolean;
};

export default function SourceField({ params, form, isUpdate }: Props) {
  const [fields, setFields] = useState<Array<FieldMetadata>>([]);

  useEffect(() => {
    if (params.project && params.model) {
      getModelByPhysicalName(params.project, params.model).then(({ success, data }) => {
        if (success && data) {
          setFields(data.fields?.filter((field) => field.type === FieldType.TEXT) || []);
        }
      });
    }
  }, [params]);

  return (
    <>
      <FormField
        control={form.control}
        name="placeholder"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Placeholder</FormLabel>
            <FormControl>
              <Input placeholder="Field placeholder" className="w-full" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="sourceField"
        render={({ field }) => (
          <FormItem className="w-full">
            <FormLabel>Source field</FormLabel>
            <Select
              disabled={isUpdate || fields.length === 0}
              onValueChange={field.onChange}
              defaultValue={(field.value as string) || ""}
            >
              <FormControl>
                <SelectTrigger className="flex flex-row items-center">
                  <SelectValue placeholder="Select source field" className="placeholder:text-dark-gray" />
                  {false && <Spinner variant="secondary" />}
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {fields.map((field) => (
                  <SelectItem key={field.id} value={field.physicalName}>
                    {field.logicalName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
}
