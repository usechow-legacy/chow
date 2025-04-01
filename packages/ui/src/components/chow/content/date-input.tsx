"use client";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui";
import { Field } from "@chow/shared";
import { useFormContext } from "react-hook-form";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";

type Props = {
  currentField: Field;
};

export function DateInput({ currentField }: Props) {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name={currentField.physicalName}
      render={({ field }) => (
        <FormItem className="ui:flex ui:flex-col">
          <div className="ui:items-center ui:justify-between">
            <FormLabel>{currentField.logicalName}</FormLabel>

            {!currentField.required && (
              <Label className="ui:text-xs ui:text-muted-foreground">
                Optional
              </Label>
            )}
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant={"outline"}
                  className={cn(
                    "ui:w-[240px] ui:pl-3 ui:text-left ui:font-normal",
                    !field.value && "ui:text-muted-foreground",
                  )}
                >
                  {field.value ? (
                    format(field.value, "PPP")
                  ) : (
                    <span>Pick a date</span>
                  )}
                  <CalendarIcon className="ui:ml-auto ui:h-4 ui:w-4 ui:opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>

            <PopoverContent className="ui:w-auto ui:p-0!" align="start">
              <Calendar
                mode="single"
                selected={field.value}
                onSelect={field.onChange}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {currentField.description && (
            <FormDescription>{currentField.description}</FormDescription>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
