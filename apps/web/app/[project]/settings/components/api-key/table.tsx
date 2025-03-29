"use client";

import React from "react";

export default function Table() {
  return <div>Table</div>;
}

// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
// import { getColumns } from "./columns";
// import { useParams } from "next/navigation";
// import { ApiKey } from "@/lib/entities/api-key.entity";
//
// interface DataTableProps<TData, TValue> {
//   columns: ColumnDef<TData, TValue>[];
//   data: TData[];
// }
//
// export function DataTable<TData, TValue>({ data }: { data: Array<ApiKey> }) {
//   const params = useParams<{ project: string }>();
//   const table = useReactTable({
//     data,
//     columns: getColumns(params.project),
//     getCoreRowModel: getCoreRowModel(),
//   });
//
//   return (
//     <div className="border border-tertiary rounded-md">
//       <Table>
//         <TableHeader>
//           {table.getHeaderGroups().map((headerGroup) => (
//             <TableRow key={headerGroup.id}>
//               {headerGroup.headers.map((header) => {
//                 return (
//                   <TableHead key={header.id}>
//                     {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
//                   </TableHead>
//                 );
//               })}
//             </TableRow>
//           ))}
//         </TableHeader>
//         <TableBody>
//           {table.getRowModel().rows?.length ? (
//             table.getRowModel().rows.map((row) => (
//               <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
//                 {row.getVisibleCells().map((cell) => (
//                   <TableCell key={cell.id} className={cell.column.id === "key" ? "w-full" : ""}>
//                     {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             ))
//           ) : (
//             <TableRow>
//               <TableCell colSpan={getColumns(params.project).length} className="h-24 text-center">
//                 No results.
//               </TableCell>
//             </TableRow>
//           )}
//         </TableBody>
//       </Table>
//     </div>
//   );
// }
