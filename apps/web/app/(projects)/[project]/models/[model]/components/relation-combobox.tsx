"use client";

import { getRelationContent } from "@/actions/content.actions";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import Spinner from "@/components/ui/spinner";
import { Field } from "@/lib/entities/field.entity";
import { RelationType } from "@/lib/enums/relation-type.enum";
import { useDebounce } from "@/lib/hooks/use-debounce";
import { cn } from "@/lib/utils";
import { CaretSortIcon, CheckIcon, MinusIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";

export default function RelationCombobox({
  form,
  current,
  defaultValue = [],
}: {
  form: UseFormReturn<Record<string, string | number>>;
  current: Field;
  defaultValue?: Array<{
    id: number;
    label: string;
  }>;
}) {
  const isManyToMany = current.relation?.relationType === RelationType.MANY_TO_MANY;
  const params = useParams<{ project: string }>();
  const [relationContent, setRelationContent] = useState<Array<Record<string, unknown>>>([]);
  const [selected, setSelected] = useState<Array<{ id: number; label: string }>>(defaultValue);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  const handleSelection = (value: string) => {
    const found = relationContent.find((item) => item.id === parseInt(value));

    if (!found) return;

    if (isManyToMany) {
      if (selected.find((item) => item.id === parseInt(value))) {
        setSelected((prevState) => prevState.filter((stateValue) => stateValue.id !== parseInt(value)));
      } else {
        setSelected((prevState) => [
          ...prevState,
          { id: parseInt(value), label: found[current.relation?.displayField!] as string },
        ]);
      }

      return;
    }

    if (selected[0]?.id === parseInt(value)) {
      setSelected([]);
    } else {
      setSelected([{ id: parseInt(value), label: found[current.relation?.displayField!] as string }]);
    }
    setOpen(false);
  };

  useEffect(() => {
    getRelationContent(params.project, current.physicalName, current.relation?.displayField!, query).then(
      (response) => {
        setLoading(false);
        if (response.success && !!response.data) {
          setRelationContent(response.data);
        }
      },
    );
  }, [debouncedQuery]);

  useEffect(() => {
    setLoading(true);
  }, [query]);

  useEffect(() => {
    if (form && current) {
      form.setValue(current.physicalName, selected.map((item) => item.id).join(","));
    }
  }, [form, current, selected]);

  return (
    <FormField
      control={form.control}
      name={current.physicalName}
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            {current.logicalName} {current.required && <span className="text-error-600">*</span>}
          </FormLabel>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn("w-full justify-between", !field.value && "text-muted-foreground")}
                >
                  {isManyToMany ? "Select items" : <ComboboxLabel item={selected[0]} />}
                  <CaretSortIcon className="w-4 h-4 ml-2 opacity-50 shrink-0" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] max-h-[--radix-popover-content-available-height] p-0">
              <Command filter={() => 1}>
                <CommandInput placeholder="Search item..." value={query} onValueChange={(value) => setQuery(value)} />
                <CommandList>
                  {loading ? (
                    <div className="flex flex-row items-center justify-center py-6 text-center text-sm">
                      <Spinner />
                    </div>
                  ) : (
                    <>
                      <CommandEmpty>No items found.</CommandEmpty>
                      <CommandGroup>
                        {relationContent.map((item) => (
                          <CommandItem value={String(item.id)} key={item.id as number} onSelect={handleSelection}>
                            <CheckIcon
                              className={cn(
                                "mr-2 h-4 w-4",
                                selected.find((selectedItem) => (item.id as number) === selectedItem.id)
                                  ? "opacity-100"
                                  : "opacity-0",
                              )}
                            />
                            {item[current.relation?.displayField!] as string}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </>
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          {isManyToMany && (
            <ScrollArea className="flex flex-col space-y-1 max-h-24">
              {selected.map((item) => (
                <SelectedItem
                  key={item.id}
                  item={item}
                  handleRemove={() =>
                    setSelected((prevState) => prevState.filter((stateItem) => stateItem.id !== item.id))
                  }
                />
              ))}
            </ScrollArea>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function ComboboxLabel({ item = undefined }: { item?: { id: number; label: string } }) {
  if (!item) {
    return <span>Select an item</span>;
  }

  return <span>{item.label as string}</span>;
}

function SelectedItem({ item, handleRemove }: { item: { id: number; label: string }; handleRemove: () => void }) {
  return (
    <div className="flex items-center justify-between px-2 py-0.5 text-sm text-gray-600">
      {item.label}
      <button type="button" className="ml-2 text-sm text-gray-400 hover:text-gray-500" onClick={handleRemove}>
        <MinusIcon />
      </button>
    </div>
  );
}
