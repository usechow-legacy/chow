"use client";

import {
  type Table as TableType,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { createContext, useContext, useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Field } from "@chow/shared";
import { getColumns } from "./columns";

type ContentTableContextState = {
  table: TableType<unknown> | null;
};
const contentTableContextInitialState: ContentTableContextState = {
  table: null,
};

const ContentTableContext = createContext<ContentTableContextState>(
  contentTableContextInitialState,
);

function useContentTableContext() {
  const context = useContext(ContentTableContext);

  if (context.table === null) {
    throw new Error(
      "Invalid content context, make sure to inizialize context correctly",
    );
  }

  return { table: context.table };
}

interface DataTableProps<TData> {
  children: React.ReactNode;
  fields: Array<Field>;
  items: TData[];
}

export function ContentTable<TData>({
  children,
  fields,
  items,
}: DataTableProps<TData>) {
  const [rowSelection, setRowSelection] = useState({});
  const [sorting, setSorting] = useState<SortingState>([
    {
      id: "id",
      desc: false,
    },
  ]);

  const table = useReactTable({
    data: items,
    columns: getColumns(fields),
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    enableSortingRemoval: false,
    state: {
      sorting,
      rowSelection,
    },
  });

  return (
    <ContentTableContext.Provider value={{ table }}>
      <Table className="ui-border-separate ui-border-spacing-0 [&_td]:ui-border-border [&_tfoot_td]:ui-border-t [&_th]:ui-border-b [&_th]:ui-border-border [&_tr:not(:last-child)_td]:ui-border-b [&_tr]:ui-border-none">
        {children}
      </Table>
    </ContentTableContext.Provider>
  );
}

export function ContentTableHeader() {
  const { table } = useContentTableContext();

  return (
    <TableHeader className="ui-sticky ui-top-0 ui-bg-background ui-z-10">
      {table.getHeaderGroups().map((headerGroup) => (
        <TableRow
          key={headerGroup.id}
          className="hover:ui-bg-transparent *:ui-border-border [&>:not(:last-child)]:ui-border-r ui-h-10"
        >
          {headerGroup.headers.map((header) => {
            return (
              <TableHead
                key={header.id}
                className={cn(
                  "ui-h-10 ui-text-xs",
                  header.id === "select" && "ui-size-10 ui-px-3",
                )}
              >
                {header.isPlaceholder ? null : header.column.getCanSort() ? (
                  <div
                    className={cn(
                      header.column.getCanSort() &&
                        "ui-flex ui-h-full ui-cursor-pointer ui-select-none ui-items-center ui-justify-between ui-gap-2",
                    )}
                    onClick={header.column.getToggleSortingHandler()}
                    onKeyDown={(e) => {
                      if (
                        header.column.getCanSort() &&
                        (e.key === "Enter" || e.key === " ")
                      ) {
                        e.preventDefault();
                        header.column.getToggleSortingHandler()?.(e);
                      }
                    }}
                    tabIndex={header.column.getCanSort() ? 0 : undefined}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                    {{
                      asc: (
                        <ChevronUp
                          className="ui-shrink-0 ui-opacity-60"
                          size={16}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      ),
                      desc: (
                        <ChevronDown
                          className="ui-shrink-0 ui-opacity-60"
                          size={16}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      ),
                    }[header.column.getIsSorted() as string] ?? null}
                  </div>
                ) : (
                  flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )
                )}
              </TableHead>
            );
          })}
        </TableRow>
      ))}
    </TableHeader>
  );
}

export function ContentTableBody() {
  const { table } = useContentTableContext();

  return (
    <TableBody>
      {table.getRowModel().rows?.length ? (
        table.getRowModel().rows.map((row) => (
          <TableRow
            key={row.id}
            data-state={row.getIsSelected() && "selected"}
            className="ui-h-10 *:ui-border-border [&>:not(:last-child)]:ui-border-r"
          >
            {row.getVisibleCells().map((cell) => (
              <TableCell
                key={cell.id}
                className={cn(
                  "ui-text-xs",
                  cell.column.id === "select" && "ui-w-10 ui-px-3",
                )}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))
      ) : (
        <TableRow>
          <TableCell
            // colSpan={columns.length}
            className="ui-h-24 ui-text-center"
          >
            No results.
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  );
}

// export function ContentTableRow() {
//   return (
//     <TableRow
//       key={row.id}
//       data-state={row.getIsSelected() && "selected"}
//       className="ui-h-10 *:ui-border-border [&>:not(:last-child)]:ui-border-r"
//     >
//       {row.getVisibleCells().map((cell) => (
//         <TableCell
//           key={cell.id}
//           className={cn(
//             "ui-text-xs",
//             cell.column.id === "select" && "ui-w-10 ui-px-3",
//           )}
//         >
//           {flexRender(cell.column.columnDef.cell, cell.getContext())}
//         </TableCell>
//       ))}
//     </TableRow>
//   );
// }
