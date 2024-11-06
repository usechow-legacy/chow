"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useModelContext } from "@/contexts/model.context";
import { getColumnVisibilyStorageKey } from "@/lib/constants";
import { Model } from "@/lib/entities/model.entity";
import { useLocalStorage } from "@/lib/hooks/use-local-storage";
import { flexRender, getCoreRowModel, useReactTable, VisibilityState } from "@tanstack/react-table";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import ContentSheet from "../../components/content-sheet";
import { getColumns } from "./columns";
import { cn } from "@/lib/utils";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export function DataTable<TData, TValue>({ model, data }: { model: Model; data: Array<Record<string, unknown>> }) {
  const params = useParams<{ project: string; model: string }>();

  const context = useModelContext();
  const columns = getColumns(model.fields!) as any;
  const storage = useLocalStorage(getColumnVisibilyStorageKey(params.project, params.model));

  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      columnVisibility,
    },
  });

  useEffect(() => {
    if (!context.content?.table) {
      context.content?.setTable(table);
    }
  }, [context, table]);

  useEffect(() => {
    if (storage && columnVisibility) {
      setColumnVisibility(storage.getItem() || {});
    }
  }, []);

  return (
    <ScrollArea className="w-full overflow-x-auto">
      <div className="w-full whitespace-nowrap">
        <Table className="relative min-w-full">
          <TableHeader className="bg-primary">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      style={{
                        minWidth: header.column.columnDef.size,
                        maxWidth: header.column.columnDef.size,
                      }}
                      className={cn("", header.column.id !== "checkbox" && "w-full")}
                    >
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="text-sm text-gray">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <ContentSheet key={row.id} model={model} content={row.original}>
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="cursor-pointer">
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                    ))}
                  </TableRow>
                </ContentSheet>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
