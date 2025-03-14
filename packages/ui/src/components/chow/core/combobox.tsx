"use client";

import * as React from "react";
import { Check, ChevronsUpDown, XIcon } from "lucide-react";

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
};

export function Combobox({ items }: Props) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState(items[0]?.value || "");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setQuery(selected);
  }, [selected]);

  return (
    <Popover open={open}>
      <PopoverTrigger
        onMouseDown={() => {
          setOpen((prevOpen) => !prevOpen);
          inputRef.current?.focus();
        }}
        className="ui-relative"
      >
        <Input
          placeholder="Select an option"
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <div className="ui-absolute ui-top-0 ui-bottom-0 ui-right-0 ui-h-full ui-flex ui-items-center ui-justify-center ui-w-8">
          {query ? (
            <XIcon
              className="ui-h-4 ui-w-4 ui-shrink-0 ui-opacity-50"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setSelected("");
              }}
            />
          ) : (
            <ChevronsUpDown className="ui-h-4 ui-w-4 ui-shrink-0 ui-opacity-50" />
          )}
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
                .filter((item) => item.value.includes(query))
                .map((item) => (
                  <CommandItem
                    key={item.value}
                    value={item.value}
                    onSelect={(currentValue) => {
                      setSelected(
                        currentValue === selected ? "" : currentValue,
                      );
                      setOpen(false);
                    }}
                    className="ui-inline-flex ui-justify-between ui-w-full"
                  >
                    {item.label}

                    <Check
                      className={cn(
                        "ui-h-4 ui-w-4",
                        selected === item.value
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
