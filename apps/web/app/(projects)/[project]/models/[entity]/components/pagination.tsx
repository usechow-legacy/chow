"use client";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export default function Pagination({ total }: { total: number }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentPage = parseInt(searchParams.get("page") || "0");
  const currentLimit = parseInt(searchParams.get("limit") || "20");

  const updateQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);

      return params.toString();
    },
    [searchParams],
  );

  const handleQueryPush = (name: string, value: string) => {
    router.push(`?${updateQueryString(name, value)}`);
  };

  return (
    <div className="flex flex-row items-center justify-end px-4 py-4 space-x-2">
      <Select onValueChange={(value) => handleQueryPush("limit", value)} defaultValue={String(currentLimit)}>
        <SelectTrigger className="w-[128px] h-8 border-tertiary shadow-none">
          <div className="flex flex-row items-center justify-between w-full">
            <p className="text-xs text-dark-gray">
              <span className="font-medium text-gray">{currentLimit}</span> per page
            </p>
          </div>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="10" className="text-xs text-dark-gray group">
            <span className="font-medium text-gray group-hover:text-primary-600">10</span> per page
          </SelectItem>
          <SelectItem value="20" className="text-xs text-dark-gray group">
            <span className="font-medium text-gray group-hover:text-primary-600">20</span> per page
          </SelectItem>
          <SelectItem value="50" className="text-xs text-dark-gray group">
            <span className="font-medium text-gray group-hover:text-primary-600">50</span> per page
          </SelectItem>
        </SelectContent>
      </Select>

      <div className="flex flex-row items-center space-x-3 border border-tertiary divide-x divide-tertiary rounded-md">
        <div className="py-1 pl-3">
          <p className="text-xs text-dark-gray">
            <span className="font-medium text-gray">
              {getItemsStartNumber(currentPage, currentLimit)}-{getItemsEndNumber(currentPage, currentLimit, total)}
            </span>{" "}
            of {total}
          </p>
        </div>

        <div className="flex flex-row items-center h-8 py-1 bg-secondary">
          <Button
            variant="ghost"
            size="icon"
            className="border-none"
            disabled={currentPage === 0}
            onClick={() => handleQueryPush("page", String(currentPage - 1))}
          >
            <ChevronLeft className="size-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="border-none"
            onClick={() => handleQueryPush("page", String(currentPage + 1))}
          >
            <ChevronRight className="size-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}

const getItemsStartNumber = (currentPage: number, currentLimit: number): number => {
  return currentPage * currentLimit + 1;
};

const getItemsEndNumber = (page: number, limit: number, total: number): number => {
  const endindItemNumber = page * limit + limit;

  return endindItemNumber < total ? endindItemNumber : total;
};
