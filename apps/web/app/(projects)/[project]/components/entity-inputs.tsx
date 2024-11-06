"use client";

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useEntityFormContext } from "@/contexts/entity-form.context";
import { getValueSlug } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import { CheckIcon } from "@radix-ui/react-icons";

type Props = {};

export default function EntityInputs({}: Props) {
  const { form, pending } = useEntityFormContext();

  if (!form) {
    throw new Error("Form cannot be null, make sure to use entity form context correctly.");
  }

  const logicalName = form.watch("logicalName");

  useEffect(() => {
    form.setValue("physicalName", getValueSlug(logicalName));
  }, [form, logicalName]);

  return (
    <div>
      <div className="p-4 space-y-4">
        <FormField
          control={form.control}
          name="logicalName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Name" className="w-full" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="physicalName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Identifier</FormLabel>
              <FormControl>
                <Input
                  placeholder="Identifier"
                  className="w-full"
                  {...field}
                  onChange={(event) => field.onChange(getValueSlug(event.target.value))}
                />
              </FormControl>
              <FormDescription className="pt-1 text-xs text-dark-gray">
                Must be unique and cannot be changed
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="section"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Section</FormLabel>
              <Select onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="No section" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {[].map((section: { id: number; logicalName: string }) => (
                    <SelectItem key={section.id} value={section.id.toString()}>
                      {section.logicalName}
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
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Description" className="w-full resize-none" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormMessage>{form.formState.errors.root?.message}</FormMessage>
      </div>

      <DialogFooter className="py-2 px-4 border-t border-t-tertiary">
        <DialogClose asChild>
          <Button variant="ghost">Cancel</Button>
        </DialogClose>

        <Button type="submit" className="space-x-1" disabled={pending}>
          {pending ? <Spinner /> : <CheckIcon />}
          <span>Add Model</span>
        </Button>
      </DialogFooter>
    </div>
  );
}
