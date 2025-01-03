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
  removeAdminUI: (adminId: number) => void;
  isLoggedAdmin: boolean;
};

export default function AdminActionsDropdown({ admin, removeAdminUI, isLoggedAdmin }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <DotsVerticalIcon />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <RemoveAdminAlert admin={admin} removeAdminUI={removeAdminUI} isLoggedAdmin={isLoggedAdmin}>
          <DropdownMenuItem onSelect={(event) => event.preventDefault()}>
            {isLoggedAdmin ? "Leave" : "Remove"}
          </DropdownMenuItem>
        </RemoveAdminAlert>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
