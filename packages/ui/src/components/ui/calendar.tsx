"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("ui:p-3", className)}
      classNames={{
        months: "ui:flex ui:flex-col ui:sm:flex-row ui:gap-2",
        month: "ui:flex ui:flex-col ui:gap-4",
        caption: "ui:flex ui:justify-center ui:pt-1 ui:relative ui:items-center ui:w-full",
        caption_label: "ui:text-sm ui:font-medium",
        nav: "ui:flex ui:items-center ui:gap-1",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "ui:size-7 ui:bg-transparent ui:p-0 ui:opacity-50 ui:hover:opacity-100"
        ),
        nav_button_previous: "ui:absolute ui:left-1",
        nav_button_next: "ui:absolute ui:right-1",
        table: "ui:w-full ui:border-collapse ui:space-x-1",
        head_row: "ui:flex",
        head_cell:
          "ui:text-muted-foreground ui:rounded-md ui:w-8 ui:font-normal ui:text-[0.8rem]",
        row: "ui:flex ui:w-full ui:mt-2",
        cell: cn(
          "ui:relative ui:p-0 ui:text-center ui:text-sm ui:focus-within:relative ui:focus-within:z-20 [&:has([aria-selected])]:ui:bg-accent [&:has([aria-selected].day-range-end)]:ui:rounded-r-md",
          props.mode === "range"
            ? "[&:has(>.day-range-end)]:ui:rounded-r-md [&:has(>.day-range-start)]:ui:rounded-l-md first:[&:has([aria-selected])]:ui:rounded-l-md last:[&:has([aria-selected])]:ui:rounded-r-md"
            : "[&:has([aria-selected])]:ui:rounded-md"
        ),
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "ui:size-8 ui:p-0 ui:font-normal ui:aria-selected:opacity-100"
        ),
        day_range_start:
          "ui:day-range-start ui:aria-selected:bg-primary ui:aria-selected:text-primary-foreground",
        day_range_end:
          "ui:day-range-end ui:aria-selected:bg-primary ui:aria-selected:text-primary-foreground",
        day_selected:
          "ui:bg-primary ui:text-primary-foreground ui:hover:bg-primary ui:hover:text-primary-foreground ui:focus:bg-primary ui:focus:text-primary-foreground",
        day_today: "ui:bg-accent ui:text-accent-foreground",
        day_outside:
          "ui:day-outside ui:text-muted-foreground ui:aria-selected:text-muted-foreground",
        day_disabled: "ui:text-muted-foreground ui:opacity-50",
        day_range_middle:
          "ui:aria-selected:bg-accent ui:aria-selected:text-accent-foreground",
        day_hidden: "ui:invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ className, ...props }) => (
          <ChevronLeft className={cn("ui:size-4", className)} {...props} />
        ),
        IconRight: ({ className, ...props }) => (
          <ChevronRight className={cn("ui:size-4", className)} {...props} />
        ),
      }}
      {...props}
    />
  )
}

export { Calendar }
