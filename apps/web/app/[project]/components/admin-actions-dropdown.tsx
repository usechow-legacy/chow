import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Admin } from "@/lib/entities/admin.entity";
import { DotsVerticalIcon } from "@radix-ui/react-icons";
import RemoveAdminAlert from "./remove-admin-alert";

type Props = {
  admin: Admin;
};

export default function AdminActionsDropdown({ admin }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <DotsVerticalIcon />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <RemoveAdminAlert admin={admin}>
          <DropdownMenuItem onSelect={(event) => event.preventDefault()}>Remove</DropdownMenuItem>
        </RemoveAdminAlert>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
