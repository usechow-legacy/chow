"use client"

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
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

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
        <FormItem className="flex flex-col">
          <div className="ui-flex ui-items-center ui-justify-between ui-gap-1">
            <FormLabel>{currentField.logicalName}</FormLabel>

            {!currentField.required && (
              <span className="ui-text-xs ui-text-muted-foreground">
                Optional
              </span>
            )}
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-[240px] pl-3 text-left font-normal",
                    !field.value && "text-muted-foreground"
                  )}
                >
                  {field.value ? (
                    format(field.value, "PPP")
                  ) : (
                    <span>Pick a date</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent align="start" >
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
