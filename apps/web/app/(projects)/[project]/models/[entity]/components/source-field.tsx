"use client";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Spinner from "@/components/ui/spinner";
import { Field } from "@/lib/entities/field.entity";
import { FieldType } from "@/lib/enums/field-type.enum";
import { getEntityByName } from "@/lib/services/entities.service";
import { EntityTypesEnum } from "@/lib/types/entity-types";
import { useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";

type Props = {
  params: { project: string; model: string };
  form: UseFormReturn<Record<string, string | number>>;
  isUpdate: boolean;
};

export default function SourceField({ params, form, isUpdate }: Props) {
  const [fields, setFields] = useState<Array<Field>>([]);

  useEffect(() => {
    if (params.project && params.model) {
      try {
        getEntityByName({ type: EntityTypesEnum.MODELS, project: params.project, entityName: params.model }).then(
          (entity) => {
            const filteredFields = entity.fields.filter((field) => field.type === FieldType.TEXT);
            setFields(filteredFields);
          },
        );
      } catch (error) {
        form.setError("sourceField", {
          message: "An error occured while loading fields, try again later.",
        });
      }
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
              defaultValue={(fields.find((item) => item.id === field.value)?.logicalName as string) || ""}
            >
              <FormControl>
                <SelectTrigger className="flex flex-row items-center">
                  <SelectValue placeholder="Select source field" className="placeholder:text-dark-gray" />
                  {false && <Spinner variant="secondary" />}
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {fields.map((field) => (
                  <SelectItem key={field.id} value={field.id.toString()}>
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
