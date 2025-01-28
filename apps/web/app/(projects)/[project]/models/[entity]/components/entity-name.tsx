"use client";

import { updateEntityLogicalNameAction } from "@/actions/entities.actions";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { EntityTypesEnum } from "@/lib/types/entity-types";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function EntityName({ name, identifier }: { name: string; identifier: string }) {
  const params = useParams<{ project: string }>();
  const [value, setValue] = useState(name);
  const [editing, setEditing] = useState(false);

  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && ref.current) {
      ref.current.focus();
    }
  }, [editing]);

  const handleSubmit = async () => {
    if (value !== name) {
      setEditing(false);
      const response = await updateEntityLogicalNameAction.bind(
        null,
        params.project,
        EntityTypesEnum.MODELS,
        identifier,
      )({ logicalName: value });

      if (response?.data) {
        toast.success("Updated!", { description: "Model name has been updated." });
      } else {
        toast.error("Failed to update.", {
          description: "An error occured while updating model name, please try again later.",
        });
      }
    }
  };

  return (
    <TooltipProvider delayDuration={100}>
      <form
        onDoubleClick={() => setEditing(true)}
        className="cursor-pointer text-white"
        onSubmit={async (event) => {
          event.preventDefault();
          await handleSubmit();
        }}
      >
        {editing ? (
          <Input
            className="w-full px-0 py-0 m-0 text-sm bg-transparent font-medium border-none shadow-none h-min text-nowrap"
            value={value}
            ref={ref}
            onBlur={handleSubmit}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Model Name"
          />
        ) : (
          <Tooltip>
            <TooltipTrigger className="flex flex-row items-center justify-start cursor-pointer w-min">
              <h2 className="font-medium cursor-pointer select-none text-nowrap selection:bg-transparent">{value}</h2>
            </TooltipTrigger>
            <TooltipContent side="right" align="center">
              <p>Double Click to edit</p>
            </TooltipContent>
          </Tooltip>
        )}
      </form>
    </TooltipProvider>
  );
}
