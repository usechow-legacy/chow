"use client";

import { Dialog, DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFormContext } from "react-hook-form";
import { FieldType, getValueSlug } from "@chow/shared";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { fieldsData } from "@/lib/types/fields";
import { LucideProps } from "lucide-react";
import { useEffect } from "react";
import { ButtonWithLoader } from "@/components/ui";

export function FieldDialog({
  children,
  ...props
}: React.ComponentProps<typeof Dialog>) {
  return <Dialog {...props}>{children}</Dialog>;
}

export function FieldForm({ isUpdate }: { isUpdate: boolean }) {
  const form = useFormContext();

  const logicalName = form.watch("logicalName");
  const fieldType = form.watch("fieldType");

  useEffect(() => {
    if (form && !isUpdate) {
      form.setValue("physicalName", getValueSlug(logicalName));
    }
  }, [form, isUpdate, logicalName]);

  return (
    <div className="ui:flex ui:flex-col ui:gap-4">
      <div className="ui:inline-flex ui:gap-4">
        <FormField
          control={form.control}
          name="logicalName"
          render={({ field }) => (
            <FormItem className="ui:w-full">
              <FormLabel htmlFor={field.name}>Name</FormLabel>

              <FormControl>
                <Input placeholder="Article" {...field} />
              </FormControl>
              <FormDescription>Display name of this entity.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="physicalName"
          render={({ field }) => (
            <FormItem className="ui:w-full">
              <FormLabel>Identifier</FormLabel>
              <FormControl>
                <Input
                  disabled={isUpdate}
                  placeholder="articles"
                  {...field}
                  onChange={(event) =>
                    field.onChange(getValueSlug(event.target.value))
                  }
                />
              </FormControl>
              <FormDescription>Identifier cannot be changed.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="fieldType"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Field type</FormLabel>
            <Select
              disabled={isUpdate}
              onValueChange={field.onChange}
              defaultValue={String(field.value as number)}
            >
              <FormControl>
                <SelectTrigger className="ui:w-full">
                  <SelectValue placeholder="Select the field type" />
                </SelectTrigger>
              </FormControl>

              <SelectContent>
                {fieldsData.map((currentFieldType) => (
                  <FieldTypesSelectItem
                    key={currentFieldType.id}
                    item={currentFieldType}
                  />
                ))}
              </SelectContent>
            </Select>
            <FormDescription>Select the type of the field.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />

      {Number(fieldType) !== FieldType.BOOLEAN && (
        <FormField
          control={form.control}
          name="required"
          render={({ field }) => (
            <div className="ui:relative ui:flex ui:w-full ui:items-start ui:gap-2 ui:rounded-lg ui:border ui:border-input ui:p-4 ui:shadow-sm ui:shadow-black/5 ui:has-data-[state=checked]:border-ring">
              <Switch
                disabled={isUpdate}
                checked={field.value}
                onCheckedChange={field.onChange}
                className="ui:order-1 ui:h-4 ui:w-6 ui:after:absolute ui:after:inset-0 ui:[&_span]:size-3 ui:data-[state=checked]:[&_span]:translate-x-4 ui:data-[state=checked]:[&_span]:rtl:-translate-x-2"
              />
              <div className="ui:grid ui:grow ui:gap-2">
                <FormLabel>Required</FormLabel>
                <FormDescription>
                  An entity cannot be created without a required field.
                </FormDescription>
              </div>
            </div>
          )}
        />
      )}
    </div>
  );
}

export function FieldFormActions({
  isPending = false,
}: {
  isPending?: boolean;
}) {
  return (
    <DialogFooter className="ui:inline-flex ui:items-center ui:gap-2">
      <DialogClose asChild>
        <Button size="sm" variant="ghost" type="reset">
          Cancel
        </Button>
      </DialogClose>

      <ButtonWithLoader size="sm" type="submit" isPending={isPending}>
        Save
      </ButtonWithLoader>
    </DialogFooter>
  );
}

type FieldTypesSelectItemProps = {
  item: {
    id: number;
    label: string;
    description: string;
    icon: React.ForwardRefExoticComponent<
      Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
    >;
  };
};

function FieldTypesSelectItem({ item }: FieldTypesSelectItemProps) {
  const Icon = item.icon;

  return (
    <SelectItem value={String(item.id)}>
      <div className="ui:inline-flex ui:items-center ui:gap-2">
        <Icon
          aria-hidden="true"
          className="ui:shrink-0 ui:text-muted-foreground/80 ui:size-4"
        />
        <span className="ui:truncate">{item.label}</span>
      </div>
    </SelectItem>
  );
}
