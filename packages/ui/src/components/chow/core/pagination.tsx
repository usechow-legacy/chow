"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

const sizes = [10, 20, 50];

type PaginationProps = {
  children: React.ReactNode;
};

export function Pagination({ children }: PaginationProps) {
  return (
    <div className="ui:inline-flex ui:items-center ui:px-4 ui:py-2 ui:space-x-2">
      {children}
    </div>
  );
}

type PaginationPageProps = {} & React.ComponentProps<typeof Select>;

export function PaginationPage({ ...props }: PaginationPageProps) {
  return (
    <Select {...props}>
      <SelectTrigger className="ui:w-40 ui:text-xs">
        <SelectValue placeholder="Page Size" />
      </SelectTrigger>
      <SelectContent>
        {sizes.map((item) => (
          <SelectItem key={item} value={String(item)} className="ui:text-xs">
            <span>{item}</span> per page
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

type PaginationActionsProps = {
  size: number;
  page: number;
  total: number;
  onClick: (value: number) => void;
};

export function PaginationActions({
  size,
  page,
  total,
  onClick,
}: PaginationActionsProps) {
  return (
    <div className="ui:inline-flex ui:items-center ui:border ui:border-border ui:rounded-md">
      <div className="ui:py-1 ui:px-3">
        <p className="ui:text-xs ui:text-muted-foreground ui:text-nowrap">
          <span className="ui:font-medium ui:text-primary">
            {size * page + 1} -{" "}
            {page * size + size >= total ? total : size * page + size}&nbsp;
          </span>
          of {total}
        </p>
      </div>

      <Separator orientation="vertical" className="ui:w-px ui:h-4" />

      <div className="ui:inline-flex">
        <Button
          variant="ghost"
          size="icon"
          disabled={page === 0}
          onClick={() => onClick(page - 1)}
        >
          <ChevronLeft className="ui:size-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          disabled={page * size + size >= total}
          onClick={() => onClick(page + 1)}
        >
          <ChevronRight className="ui:size-4" />
        </Button>
      </div>
    </div>
  );
}
