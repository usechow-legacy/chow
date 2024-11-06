"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Field } from "@/lib/entities/field.entity";
import { ImageIcon } from "@radix-ui/react-icons";
import MediaCard from "../media/components/media-card";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useModelContext } from "@/contexts/model.context";

export default function SelectMedia({
  current,
  defaultValue = [],
  onChange,
}: {
  current: Field;
  defaultValue: Array<number>;
  onChange: (selected: Array<number>) => void;
}) {
  const context = useModelContext();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Array<number>>(defaultValue);

  useEffect(() => {
    onChange(selected);
  }, [selected]);

  const handleSelection = (value: number) => {
    const found = selected.indexOf(value);

    if (current.multipleValues) {
      if (found === -1) {
        setSelected((prevState) => [...prevState, value]);
      } else {
        setSelected((prevState) => prevState.filter((stateValue) => stateValue !== value));
      }
    } else {
      setSelected((prevState) => (prevState[0] === value ? [] : [value]));
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="text-start flex flex-col space-y-1">
        <Label className="text-xs text-dark-gray">
          {current.logicalName} {current.required && <span className="text-dark-gray">*</span>}
        </Label>

        <Button type="button" className="w-full" variant="outline">
          <span className="w-full text-left text-dark-gray">
            {selected.length === 0 ? "Select media" : `${selected.length} media selected`}
          </span>
        </Button>
      </DialogTrigger>

      <input type="hidden" value={selected.join(",")} />

      <DialogContent className="max-w-xl">
        <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-tertiary">
          <div className="flex items-center justify-center border border-tertiary rounded-md shadow-sm size-12">
            <ImageIcon className="size-5" />
          </div>

          <div>
            <DialogTitle>Select Media</DialogTitle>
            <DialogDescription className="text-xs">Select one file or multiple files</DialogDescription>
          </div>
        </DialogHeader>

        <ScrollArea className="px-4 py-4 overflow-hidden h-96">
          <div className="grid grid-cols-2 gap-4">
            {context.media.map((item) => (
              <div key={item.id} className="cursor-pointer" onClick={() => handleSelection(item.id)}>
                <MediaCard
                  media={item}
                  className={
                    (cn("hover:border-gray-900"),
                    !!selected.find((currentSelected) => currentSelected === item.id) ? "bg-tertiary" : "bg-secondary")
                  }
                />
              </div>
            ))}
          </div>
        </ScrollArea>

        <DialogFooter className="p-4 border-t border-t-tertiary">
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>

          <Button
            onClick={() => {
              setOpen(false);
            }}
          >
            <span>Save</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
