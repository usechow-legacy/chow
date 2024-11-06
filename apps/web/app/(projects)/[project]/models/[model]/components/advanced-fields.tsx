"use client";

import { getModelByPhysicalName } from "@/actions/models.actions";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Spinner from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useEditorContext } from "@/contexts/editor.context";
import { Model } from "@/lib/entities/model.entity";
import { FieldType } from "@/lib/enums/field-type.enum";
import { RelationType } from "@/lib/enums/relation-type.enum";
import { createFieldSchema } from "@/schemas/field.schemas";
import { useParams } from "next/navigation";
import { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import * as v from "valibot";
import SourceField from "./source-field";

export default function AdvancedFields({
  isUpdate = false,
  form,
  field,
}: {
  isUpdate?: boolean;
  form: UseFormReturn<v.InferInput<typeof createFieldSchema>>;
  field: FieldType;
}) {
  const params = useParams<{ project: string; model: string }>();
  const context = useEditorContext();
  const [model, setModel] = useState<Model | undefined>(undefined);
  const [pendingModelFetch, setPendingModelFetch] = useState(false);

  switch (field) {
    case FieldType.TEXT:
    case FieldType.RICH_TEXT:
    case FieldType.EMAIL:
    case FieldType.HIDDEN_TEXT:
    case FieldType.DATE:
    case FieldType.BOOLEAN: {
      return (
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
      );
    }

    case FieldType.NUMBER:
    case FieldType.DECIMAL_NUMBER: {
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
            name="isDecimal"
            render={({ field }) => (
              <FormItem className="w-full flex flex-row items-center justify-between py-4">
                <FormLabel className="text-sm">This field can have decimal numbers</FormLabel>
                <FormControl>
                  <Switch disabled={isUpdate} checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </>
      );
    }

    case FieldType.MEDIA: {
      return (
        <FormField
          control={form.control}
          name="isMultiple"
          render={({ field }) => (
            <FormItem className="w-full flex flex-row items-center justify-between py-4">
              <FormLabel className="text-sm">This field can have multiple files</FormLabel>
              <FormControl>
                <Switch disabled={isUpdate} checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    case FieldType.RELATION: {
      return (
        <div className="space-y-4">
          <div className="flex flex-row w-full space-x-2">
            <FormField
              control={form.control}
              name="destinationModel"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Model</FormLabel>
                  <Select
                    disabled={isUpdate}
                    onValueChange={async (value) => {
                      setPendingModelFetch(true);
                      field.onChange(value);

                      const response = await getModelByPhysicalName(params.project, value);
                      setModel(response.data);
                      setPendingModelFetch(false);
                    }}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a relation model" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {context.models.map((model) => (
                        <SelectItem key={model.id} value={model.physicalName}>
                          {model.logicalName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="displayField"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Display Field</FormLabel>
                  <Select disabled={isUpdate || !model} onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="flex flex-row items-center">
                        <SelectValue placeholder={!!model ? "Select a display field" : "Select a model first"} />
                        {pendingModelFetch && <Spinner variant="secondary" />}
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {model?.fields?.map((field) => (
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
          </div>

          <FormField
            control={form.control}
            name="relationType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Relation Type</FormLabel>
                <FormControl>
                  <ToggleGroup type="single" variant="outline" onValueChange={(value) => field.onChange(value)}>
                    <ToggleGroupItem value={RelationType.ONE_TO_ONE} className="w-full">
                      One to One
                    </ToggleGroupItem>
                    <ToggleGroupItem value={RelationType.ONE_TO_MANY} className="w-full">
                      Many to One
                    </ToggleGroupItem>
                    <ToggleGroupItem value={RelationType.MANY_TO_MANY} className="w-full">
                      Many to Many
                    </ToggleGroupItem>
                  </ToggleGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      );
    }

    case FieldType.UUID: {
      return (
        <SourceField
          params={params}
          form={form as unknown as UseFormReturn<Record<string, string | number>>}
          isUpdate={isUpdate}
        />
      );
    }

    default: {
      return <div>unsupported field</div>;
    }
  }
}
