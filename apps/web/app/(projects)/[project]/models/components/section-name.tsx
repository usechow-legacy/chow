"use client";

import { updateSection } from "@/actions/sections.actions";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Section } from "@/lib/entities/section.entity";
import { ChevronDown } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function SectionName({ section }: { section: Section }) {
  const params = useParams<{ project: string }>();
  const [value, setValue] = useState(section.logicalName);
  const [editing, setEditing] = useState(false);

  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && ref.current) {
      ref.current.focus();
    }
  }, [editing]);

  const handleSubmit = async () => {
    if (value !== section.logicalName) {
      setEditing(false);
      await updateSection(params.project, section.id, value);
      toast("Updated!", { description: "Section name has been updated." });
    }
  };

  if (section.id === 0) {
    return (
      <div className="flex flex-row h-8 space-x-3 items-center p-0 m-0 -mx-4 px-1.5 text-sm font-medium select-none text-nowrap">
        <ChevronDown className="size-4" />
        <span>{value}</span>
      </div>
    );
  }

  return (
    <TooltipProvider delayDuration={100}>
      <form
        onDoubleClick={() => setEditing(true)}
        onSubmit={async (event) => {
          event.preventDefault();
          await handleSubmit();
        }}
      >
        <div className="-mx-4 flex flex-row items-center h-8 px-1.5 space-x-3">
          <ChevronDown className="size-4" />

          {editing ? (
            <Input
              className="px-0 py-0 m-0 text-sm font-medium text-white border-none shadow-none h-min"
              value={value}
              ref={ref}
              onBlur={async () => {
                await handleSubmit();
              }}
              onChange={(event) => setValue(event.target.value)}
            />
          ) : (
            <Tooltip>
              <TooltipTrigger className="flex flex-row items-center justify-start w-min">
                <div className="p-0 m-0 text-sm font-medium cursor-pointer select-none text-nowrap">{value}</div>
              </TooltipTrigger>
              <TooltipContent side="right" align="center">
                <p>Double Click to edit</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </form>
    </TooltipProvider>
  );
}
