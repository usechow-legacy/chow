"use client"

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"

import { cn } from "@/lib/utils"

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "ui:peer data-[state=checked]:ui:bg-primary data-[state=unchecked]:ui:bg-input ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 dark:data-[state=unchecked]:ui:bg-input/80 ui:inline-flex ui:h-[1.15rem] ui:w-8 ui:shrink-0 ui:items-center ui:rounded-full ui:border ui:border-transparent ui:shadow-xs ui:transition-all ui:outline-none ui:focus-visible:ring-[3px] ui:disabled:cursor-not-allowed ui:disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "ui:bg-background dark:data-[state=unchecked]:ui:bg-foreground dark:data-[state=checked]:ui:bg-primary-foreground ui:pointer-events-none ui:block ui:size-4 ui:rounded-full ui:ring-0 ui:transition-transform data-[state=checked]:ui:translate-x-[calc(100%-2px)] data-[state=unchecked]:ui:translate-x-0"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
