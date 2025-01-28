"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useModelContext } from "@/contexts/model.context";
import { getColumnVisibilyStorageKey } from "@/lib/constants";
import { useLocalStorage } from "@/lib/hooks/use-local-storage";
import { LayoutIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";

export default function ColumnsHiding() {
  const params = useParams<{ project: string; model: string }>();
  const context = useModelContext();
  const storage = useLocalStorage(getColumnVisibilyStorageKey(params.project, params.model));

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
          <LayoutIcon className="size-3.5" /> <span>Columns</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {context.content?.table &&
          context.content?.table
            .getAllColumns()
            .filter((column) => column.getCanHide())
            .map((column) => {
              return (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  className="capitalize"
                  checked={column.getIsVisible()}
                  onCheckedChange={() => {
                    const state = storage.getItem() || {};

                    storage.setItem({ ...state, [column.id]: !column.getIsVisible() });
                    column.toggleVisibility(!column.getIsVisible());
                  }}
                >
                  {column.columnDef.header?.toString()}
                </DropdownMenuCheckboxItem>
              );
            })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
