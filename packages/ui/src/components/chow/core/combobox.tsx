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

const items = [
  {
    value: "next.js",
    label: "Next.js",
  },
  {
    value: "sveltekit",
    label: "SvelteKit",
  },
  {
    value: "nuxt.js",
    label: "Nuxt.js",
  },
  {
    value: "remix",
    label: "Remix",
  },
  {
    value: "astro",
    label: "Astro",
  },
];

export function Combobox() {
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
        {/* <Button */}
        {/*   variant="outline" */}
        {/*   role="combobox" */}
        {/*   aria-expanded={open} */}
        {/*   className="ui-w-[200px] ui-justify-between" */}
        {/* > */}
        {/*   {value */}
        {/*     ? frameworks.find((framework) => framework.value === value)?.label */}
        {/*     : "Select framework..."} */}
        {/*   <ChevronsUpDown className="ui-ml-2 ui-h-4 ui-w-4 ui-shrink-0 ui-opacity-50" /> */}
        {/* </Button> */}
      </PopoverTrigger>
      <PopoverContent
        className="ui-w-[--radix-popover-trigger-width] ui-p-0"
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
                  >
                    <Check
                      className={cn(
                        "ui-mr-2 ui-h-4 ui-w-4",
                        selected === item.value
                          ? "ui-opacity-100"
                          : "ui-opacity-0",
                      )}
                    />
                    {item.label}
                  </CommandItem>
                ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
