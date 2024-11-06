"use client";

import { updateModelSection } from "@/actions/models.actions";
import { createSection } from "@/actions/sections.actions";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Section } from "@/lib/entities/section.entity";
import { getValueSlug } from "@/lib/utils";
import { useAction } from "next-safe-action/hooks";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function SectionSelect({
  sections,
  defaultValue = 0,
  update = false,
  setSelectionValue,
}: {
  sections: Array<Section>;
  defaultValue?: number | null;
  update?: boolean;
  setSelectionValue?: (value: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<number>(defaultValue || 0);
  const [query, setQuery] = useState("");

  const { project, model } = useParams<{ project: string; model: string }>();
  const updateModelSectionAction = useAction(updateModelSection.bind(null, project, model), {
    onSuccess: () => {
      toast("Updated!", { description: "Model has been moved to the selected section." });
    },
    onError: () => {
      toast("Failed to update", {
        description: "An error occured, please try again later.",
      });
    },
  });

  const createSectionAction = useAction(createSection.bind(null, project, "model"), {
    onSuccess: (data) => {
      setOpen(false);
      setValue(data.data?.id || 0);

      if (setSelectionValue) {
        setSelectionValue(data.data?.id || 0);
      }

      toast("Created!", { description: "New section has been created." });
    },
    onError: (data) => {
      toast("Failed to create", {
        description: data.error.serverError?.message || "An error occured, please try again later.",
      });
    },
  });

  const handleSelect = (current: string) => {
    setValue(Number.parseInt(current));
    setOpen(false);

    if (setSelectionValue) {
      setSelectionValue(Number.parseInt(current));
    }

    if (update) {
      updateModelSectionAction.execute({ section: Number.parseInt(current) });
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="flex flex-row justify-start w-full p-0 border-none shadow-none h-min hover:bg-gray-50"
        >
          {sections.find((section) => section.id === value)?.logicalName ? (
            <span className="px-2 py-0.5 text-xs rounded text-primary-600 bg-primary-50 font-medium">
              {sections.find((section) => section.id === value)?.logicalName}
            </span>
          ) : (
            <span className="text-xs text-gray-500 py-0.5 px-2 bg-gray-50">Select a section</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command onValueChange={(current) => console.log(current)}>
          <CommandInput
            placeholder="Search section"
            value={query}
            onValueChange={(currentValue) => setQuery(currentValue)}
          />
          <CommandList>
            <CommandEmpty
              className="flex flex-row items-center px-4 py-2 space-x-2 text-sm cursor-pointer hover:bg-gray-50"
              onClick={() =>
                createSectionAction.execute({
                  logicalName: query,
                  physicalName: getValueSlug(query),
                })
              }
            >
              <span>create</span>
              <span className="bg-primary-50 py-0.5 px-2 rounded-sm font-medium text-xs capitalize text-primary-600">
                {query}
              </span>
            </CommandEmpty>
            <CommandGroup>
              <CommandItem value="0" onSelect={handleSelect}>
                No Section
              </CommandItem>

              {sections.map((section) => (
                <CommandItem key={section.id} value={section.id.toString()} onSelect={handleSelect}>
                  {section.logicalName}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
