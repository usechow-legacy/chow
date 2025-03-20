"use client";

import * as React from "react";
import { Check, ChevronsUpDown, LoaderCircle, XIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";

type Props = {
  items: Array<{ value: string; label: string }>;
  disabled?: boolean;
  isPending?: boolean;
  value: string;
  onChange: (item: string) => void;
};

export function Combobox({
  items,
  disabled = false,
  isPending = false,
  value,
  onChange,
}: Props) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const selectedItem = items.find((item) => item.value === value);
    setQuery(selectedItem?.label || "");
  }, [items, value]);

  return (
    <Popover open={open}>
      <PopoverTrigger
        onMouseDown={() => {
          setOpen((prevOpen) => !prevOpen);
          inputRef.current?.focus();
        }}
        className="ui-w-full ui-relative"
      >
        <Input
          disabled={disabled}
          className="ui-w-full"
          placeholder="Select an option"
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <div className="ui-absolute ui-top-0 ui-bottom-0 ui-right-0 ui-h-full ui-flex ui-items-center ui-justify-center ui-w-8">
          <ComboboxIcon
            disabled={disabled}
            value={query}
            onChange={onChange}
            isPending={isPending}
          />
        </div>
      </PopoverTrigger>

      <PopoverContent
        className="ui-w-[--radix-popover-trigger-width] ui-px-0 ui-py-0"
        onMouseLeave={() => setOpen(false)}
      >
        <Command>
          <CommandList>
            <CommandEmpty>No items found.</CommandEmpty>
            <CommandGroup>
              {items
                .filter((item) =>
                  item.label.toLowerCase().includes(query.toLowerCase()),
                )
                .map((item) => (
                  <CommandItem
                    key={item.value}
                    value={item.value}
                    onSelect={(currentValue) => {
                      onChange(currentValue === value ? "" : currentValue);
                      setOpen(false);
                    }}
                    className="ui-inline-flex ui-justify-between ui-w-full"
                  >
                    {item.label}

                    <Check
                      className={cn(
                        "ui-h-4 ui-w-4",
                        value === item.value
                          ? "ui-opacity-100"
                          : "ui-opacity-0",
                      )}
                    />
                  </CommandItem>
                ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

type ComboboxIconProps = {
  disabled?: boolean;
  isPending?: boolean;
  value?: string;
  onChange?: (item: string) => void;
};

function ComboboxIcon({
  disabled = false,
  isPending = false,
  value = "",
  onChange,
}: ComboboxIconProps) {
  console.log({ disabled, isPending, value });
  if (isPending) {
    return (
      <LoaderCircle
        className="ui-animate-spin ui-h-4 ui-w-4 ui-shrink-0 ui-opacity-50"
        size={16}
        strokeWidth={2}
        aria-hidden="true"
      />
    );
  }

  if (disabled) {
    return null;
  }

  if (value) {
    return (
      <XIcon
        className="ui-h-4 ui-w-4 ui-shrink-0 ui-opacity-50"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (onChange) {
            onChange("");
          }
        }}
      />
    );
  }

  return <ChevronsUpDown className="ui-h-4 ui-w-4 ui-shrink-0 ui-opacity-50" />;
}
