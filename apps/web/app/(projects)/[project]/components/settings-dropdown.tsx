"use client";

import { logout } from "@/actions/auth.actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Admin } from "@/lib/entities/admin.entity";
import { Project } from "@/lib/entities/project.entity";
import { ExitIcon } from "@radix-ui/react-icons";
import { usePathname } from "next/navigation";

export default function SettingsDropdown({
  admin,
  current,
}: {
  admin: Admin;
  projects: Array<Project>;
  current: string;
}) {
  const pathname = usePathname();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={`size-8 ${pathname === `/${current}/settings` && "bg-secondary"}`}
        >
          <Avatar>
            <AvatarImage src="" />
            <AvatarFallback>{`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent side="bottom" align="end" className="w-64 text-sm text-dark-gray">
        <DropdownMenuItem className="flex flex-row space-x-3 cursor-pointer" onClick={() => logout()}>
          <ExitIcon />
          <span>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
