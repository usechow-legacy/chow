"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sizes = [10, 20, 50];

export function Pagination({ total }: { total: number }) {
  return (
    <div className="ui-inline-flex ui-items-center ui-px-4 ui-py-2 ui-space-x-2">
      <Select defaultValue={String(sizes[0])}>
        <SelectTrigger className="ui-w-40 ui-text-xs">
          <SelectValue placeholder="Page Size" />
        </SelectTrigger>
        <SelectContent>
          {sizes.map((item) => (
            <SelectItem key={item} value={String(item)} className="ui-text-xs">
              <span>{item}</span> per page
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="ui-inline-flex ui-items-center ui-space-x-3 ui-border ui-border-border ui-divide-x ui-rounded-md">
        <div className="ui-py-1 ui-pl-3">
          <p className="ui-text-xs ui-text-muted-foreground ui-text-nowrap">
            <span className="ui-font-medium ui-text-primary">1 - 50 </span>
            of 1000
          </p>
        </div>

        <div className="ui-inline-flex">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => console.log("back")}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => console.log("next")}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
