"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

function Command({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "ui:bg-popover ui:text-popover-foreground ui:flex ui:h-full ui:w-full ui:flex-col ui:overflow-hidden ui:rounded-md",
        className
      )}
      {...props}
    />
  )
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="ui:sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent className="ui:overflow-hidden ui:p-0">
        <Command className="[&_[cmdk-group-heading]]:ui:text-muted-foreground **:data-[slot=command-input-wrapper]:ui:h-12 [&_[cmdk-group-heading]]:ui:px-2 [&_[cmdk-group-heading]]:ui:font-medium [&_[cmdk-group]]:ui:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:ui:pt-0 [&_[cmdk-input-wrapper]_svg]:ui:h-5 [&_[cmdk-input-wrapper]_svg]:ui:w-5 [&_[cmdk-input]]:ui:h-12 [&_[cmdk-item]]:ui:px-2 [&_[cmdk-item]]:ui:py-3 [&_[cmdk-item]_svg]:ui:h-5 [&_[cmdk-item]_svg]:ui:w-5">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="ui:flex ui:h-9 ui:items-center ui:gap-2 ui:border-b ui:px-3"
    >
      <SearchIcon className="ui:size-4 ui:shrink-0 ui:opacity-50" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "ui:placeholder:text-muted-foreground ui:flex ui:h-10 ui:w-full ui:rounded-md ui:bg-transparent ui:py-3 ui:text-sm ui:outline-hidden ui:disabled:cursor-not-allowed ui:disabled:opacity-50",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "ui:max-h-[300px] ui:scroll-py-1 ui:overflow-x-hidden ui:overflow-y-auto",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className="ui:py-6 ui:text-center ui:text-sm"
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "ui:text-foreground [&_[cmdk-group-heading]]:ui:text-muted-foreground ui:overflow-hidden ui:p-1 [&_[cmdk-group-heading]]:ui:px-2 [&_[cmdk-group-heading]]:ui:py-1.5 [&_[cmdk-group-heading]]:ui:text-xs [&_[cmdk-group-heading]]:ui:font-medium",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("ui:bg-border ui:-mx-1 ui:h-px", className)}
      {...props}
    />
  )
}

function CommandItem({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "data-[selected=true]:ui:bg-accent data-[selected=true]:ui:text-accent-foreground [&_svg:not([class*=text-])]:ui:text-muted-foreground ui:relative ui:flex ui:cursor-default ui:items-center ui:gap-2 ui:rounded-sm ui:px-2 ui:py-1.5 ui:text-sm ui:outline-hidden ui:select-none data-[disabled=true]:ui:pointer-events-none data-[disabled=true]:ui:opacity-50 [&_svg]:ui:pointer-events-none [&_svg]:ui:shrink-0 [&_svg:not([class*=size-])]:ui:size-4",
        className
      )}
      {...props}
    />
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ui:text-muted-foreground ui:ml-auto ui:text-xs ui:tracking-widest",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
