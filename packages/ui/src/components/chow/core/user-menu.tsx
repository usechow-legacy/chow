import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Bolt, BookOpen, Layers2, LogOut, Pin, UserPen } from "lucide-react";

type UserMenuProps = {
  children: React.ReactNode;
};

export function UserMenu({ children }: UserMenuProps) {
  return <DropdownMenu>{children}</DropdownMenu>;
}

type UserMenuTriggerProps = { image: string; label: string };

export function UserMenuTrigger({ image, label }: UserMenuTriggerProps) {
  return (
    <DropdownMenuTrigger>
      <Avatar className="ui-rounded-md">
        <AvatarImage src={image} alt="Profile image" />
        <AvatarFallback>{label}</AvatarFallback>
      </Avatar>
    </DropdownMenuTrigger>
  );
}

type UserMenuContentProps = {
  children: React.ReactNode;
};

export function UserMenuContent({ children }: UserMenuContentProps) {
  return (
    <DropdownMenuContent side="right" align="end" className="ui-max-w-64">
      {children}
    </DropdownMenuContent>
  );
}
