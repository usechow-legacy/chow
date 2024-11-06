"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Field } from "@/lib/entities/field.entity";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "@radix-ui/react-icons";
import { format } from "date-fns";
import { UseFormReturn } from "react-hook-form";

export default function DatePicker({
  form,
  current,
}: {
  form: UseFormReturn<Record<string, string | number>>;
  current: Field;
}) {
  return (
    <FormField
      control={form.control}
      name={current.physicalName}
      render={({ field }) => (
        <FormItem className="flex flex-col space-y-1.5 h-full justify-end">
          <FormLabel>
            {current.logicalName} {current.required && <span className="text-error-600">*</span>}
          </FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant={"outline"}
                  className={cn("pl-3 text-left font-normal", !field.value && "text-dark-gray")}
                >
                  {field.value ? format(field.value, "PPP") : <span>{current.placeholder || "Pick a date"}</span>}
                  <CalendarIcon className="w-4 h-4 ml-auto opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={field.value as unknown as Date} onSelect={field.onChange} />
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
