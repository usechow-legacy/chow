"use client"

import * as React from "react"
import * as TogglePrimitive from "@radix-ui/react-toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const toggleVariants = cva(
  "ui:inline-flex ui:items-center ui:justify-center ui:gap-2 ui:rounded-md ui:text-sm ui:font-medium ui:transition-colors ui:hover:bg-muted ui:hover:text-muted-foreground ui:focus-visible:outline-hidden ui:focus-visible:ring-1 ui:focus-visible:ring-ring ui:disabled:pointer-events-none ui:disabled:opacity-50 ui:data-[state=on]:bg-accent ui:data-[state=on]:text-accent-foreground ui:[&_svg]:pointer-events-none ui:[&_svg]:size-4 ui:[&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "ui:bg-transparent",
        outline:
          "ui:border ui:border-input ui:bg-transparent ui:shadow-sm ui:hover:bg-accent ui:hover:text-accent-foreground",
      },
      size: {
        default: "ui:h-9 ui:px-2 ui:min-w-9",
        sm: "ui:h-8 ui:px-1.5 ui:min-w-8",
        lg: "ui:h-10 ui:px-2.5 ui:min-w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> &
    VariantProps<typeof toggleVariants>
>(({ className, variant, size, ...props }, ref) => (
  <TogglePrimitive.Root
    ref={ref}
    className={cn(toggleVariants({ variant, size, className }))}
    {...props}
  />
))

Toggle.displayName = TogglePrimitive.Root.displayName

export { Toggle, toggleVariants }
