import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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
      <Avatar className="ui:rounded-md ui:h-8 ui:w-8">
        <AvatarImage src={image} alt="Profile image" />
        <AvatarFallback className="ui:text-xs ui:font-medium ui:rounded-md">
          {label}
        </AvatarFallback>
      </Avatar>
    </DropdownMenuTrigger>
  );
}

type UserMenuContentProps = {
  children: React.ReactNode;
};

export function UserMenuContent({ children }: UserMenuContentProps) {
  return (
    <DropdownMenuContent side="right" align="end" className="ui:max-w-64">
      {children}
    </DropdownMenuContent>
  );
}
