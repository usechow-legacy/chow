"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldType } from "@chow/shared";
import { ColumnDef, Row } from "@tanstack/react-table";
import dayjs from "dayjs";

export const getColumns: (fields: Array<Field>) => Array<ColumnDef<unknown>> = (
  fields,
) => {
  const columns: Array<ColumnDef<unknown>> = fields
    .filter(
      (field) =>
        field.type !== FieldType.HIDDEN_TEXT &&
        field.type !== FieldType.RICH_TEXT,
    )
    .map((field) => ({
      size: 256,
      accessorKey: field.physicalName,
      header: field.logicalName,
      cell: ({ row }: { row: Row<unknown> }) => getCellValue(row, field),
    }));

  columns.unshift({
    accessorKey: "id",
    header: "ID",
  });

  columns.unshift({
    size: 40,
    accessorKey: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onClick={(event) => event.stopPropagation()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  });

  columns.push(
    {
      accessorKey: "created_at",
      header: "Created at",
      cell: ({ row }: { row: Row<unknown> }) => (
        <span className="ui-text-nowrap">
          {dayjs(row.getValue("created_at")).format("DD MMM YYYY")}
        </span>
      ),
    },
    {
      accessorKey: "updated_at",
      header: "Updated at",
      cell: ({ row }: { row: Row<unknown> }) => (
        <span className="ui-text-nowrap">
          {dayjs(row.getValue("updated_at")).format("DD MMM YYYY")}
        </span>
      ),
    },
  );

  return columns;
};

const getCellValue = (row: Row<unknown>, field: Field) => {
  const value = row.getValue(field.physicalName);

  switch (field?.type) {
    case FieldType.TEXT:
    case FieldType.UUID: {
      return (
        <div className="ui-truncate ui-max-w-full ui-text-xs">
          {value as string}
        </div>
      );
    }

    case FieldType.RICH_TEXT:
      return <div>Unsupported field</div>;

    case FieldType.EMAIL: {
      return <p>{value as string}</p>;
    }

    case FieldType.HIDDEN_TEXT:
      return "Hidden Text";

    case FieldType.NUMBER: {
      return <p>{value as number}</p>;
    }

    case FieldType.DECIMAL_NUMBER: {
      return <p>{Number.parseFloat(value as string).toFixed(2)}</p>;
    }

    case FieldType.DATE: {
      return <p>{dayjs(value as string).format("DD/MM/YYYY")}</p>;
    }

    // case FieldType.MEDIA: {
    //   const media = value as Array<Media>;
    //
    //   return getMediaValue(media);
    // }
    //
    // case FieldType.RELATION: {
    //   const relation = value as {
    //     display_field: string;
    //     values: Array<{ [key: string]: unknown }>;
    //   };
    //   return getRelationValue(relation.values, relation.display_field);
    // }
    //
    // case FieldType.BOOLEAN: {
    //   return (
    //     <div className="flex flex-row items-center bg-secondary border border-tertiary w-min text-xs text-nowrap py-0.5 px-2 rounded">
    //       <p className="text-xs font-medium">{value ? "True" : "False"}</p>
    //     </div>
    //   );
    // }

    default: {
      return "Unsupported field";
    }
  }
};

// const getMediaValue = (media: Array<Media>) => {
//   if (!media || media.length === 0) {
//     return (
//       <div className="flex flex-row items-center bg-error-50 text-error-600 w-min text-nowrap py-0.5 px-2 rounded">
//         <p className="text-xs font-medium">Empty</p>
//       </div>
//     );
//   }
//
//   return (
//     <div className="flex flex-row items-center bg-primary-50 text-primary-600 w-min text-nowrap py-0.5 px-2 rounded">
//       <p className="text-xs font-medium">{media.length} selected</p>
//     </div>
//   );
// };
//
// const getRelationValue = (
//   values: Array<{ [key: string]: unknown }>,
//   displayField: string,
// ) => {
//   if (!values || values.length === 0) {
//     return (
//       <div className="flex flex-row items-center bg-error-50 text-error-600 w-min text-nowrap py-0.5 px-2 rounded">
//         <p className="text-xs font-medium">Empty</p>
//       </div>
//     );
//   }
//
//   if (values.length === 1) {
//     return (
//       <div className="flex flex-row items-center bg-primary-50 text-primary-600 w-min text-nowrap py-0.5 px-2 rounded">
//         <p className="text-xs font-medium">
//           {values[0][displayField] as string}
//         </p>
//       </div>
//     );
//   }
//
//   return (
//     <div className="flex flex-row items-center bg-primary-50 text-primary-600 w-min text-nowrap py-0.5 px-2 rounded">
//       <p className="text-xs font-medium">{values.length} selected</p>
//     </div>
//   );
// };
