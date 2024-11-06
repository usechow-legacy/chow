"use client";

import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Entity } from "@/lib/entities/entity.entity";
import { CaretSortIcon } from "@radix-ui/react-icons";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchModels({ entities }: { entities: Array<Entity> }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  const params = useParams<{ project: string }>();
  const router = useRouter();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} className="justify-between w-full">
          {value ? (
            <p className="text-dark-gray">{entities.find((entity) => entity.physicalName === value)?.logicalName}</p>
          ) : (
            <p className="text-dark-gray">Select model</p>
          )}
          <CaretSortIcon className="w-4 h-4 ml-2 opacity-50 shrink-0" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-[--radix-popover-trigger-width] max-h-[--radix-popover-content-available-height] p-0">
        <Command>
          <CommandInput placeholder="Search model" />
          <CommandList className="no-scrollbar">
            <CommandEmpty>No models found.</CommandEmpty>
            <CommandGroup>
              {entities.map((model) => (
                <CommandItem
                  key={model.physicalName}
                  value={model.physicalName}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue);
                    setOpen(false);
                    router.push(`/${params.project}/models/${model.physicalName}/content`);
                  }}
                >
                  {model.logicalName}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
