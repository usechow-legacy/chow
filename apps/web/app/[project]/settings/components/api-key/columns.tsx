"use client";

import React from "react";

export default function Columns() {
  return <div>Columns</div>;
}

// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { ApiKey } from "@/lib/entities/api-key.entity";
// import { DotsHorizontalIcon } from "@radix-ui/react-icons";
// import { ColumnDef } from "@tanstack/react-table";
// import { toast } from "sonner";
// import DeleteApiKey from "./delete-api-key";
//
// export const getColumns: (project: string) => ColumnDef<ApiKey>[] = (project) => [
//   {
//     accessorKey: "name",
//     header: "Name",
//   },
//   {
//     accessorKey: "description",
//     header: "Description",
//   },
//   {
//     accessorKey: "key",
//     header: "key",
//     cell: ({ row }) => row.original.key.slice(0, 2) + "**********",
//   },
//   {
//     id: "actions",
//     cell: ({ row }) => {
//       const apiKey = row.original;
//
//       return (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" className="w-8 h-8 p-0">
//               <span className="sr-only">Open menu</span>
//               <DotsHorizontalIcon className="w-4 h-4" />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="w-40">
//             <DropdownMenuLabel>Actions</DropdownMenuLabel>
//             <DropdownMenuItem
//               onClick={() => {
//                 navigator.clipboard.writeText(apiKey.key);
//                 toast.success("Copied!", { description: "The key has been copied to your clipboard." });
//               }}
//             >
//               Copy key
//             </DropdownMenuItem>
//             <DropdownMenuSeparator />
//             <DeleteApiKey project={project} id={apiKey.id} />
//           </DropdownMenuContent>
//         </DropdownMenu>
//       );
//     },
//   },
// ];
