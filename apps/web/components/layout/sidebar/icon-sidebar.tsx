import { logout } from "@/actions/auth.actions";
import { Admin } from "@chow/shared";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  Logo,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  UserMenu,
  UserMenuContent,
  UserMenuTrigger,
} from "@chow/ui";
import { Layers, PanelsTopLeft, Image, SunIcon, MoonIcon, MonitorIcon, LogOut } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

const items = [
  {
    id: 0,
    name: "Models",
    url: "/models",
    icon: <Layers className="size-4" />,
  },
  {
    id: 1,
    name: "Pages",
    url: "/pages",
    icon: <PanelsTopLeft className="size-4" />,
  },
  {
    id: 2,
    name: "Media",
    url: "/media",
    icon: <Image className="size-4" />,
  },
];

type Props = {
  admin: Admin;
};

export function IconSidebar({ admin }: Props) {
  const params = useParams<{ project: string; entity?: string }>();
  const pathname = usePathname();
  const currentPath = pathname.split("/").at(2) || "models";
  const { setTheme } = useTheme();

  return (
    <Sidebar collapsible="none" className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="h-8 p-0">
              <Link href="/" className="p-0 border-none">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg ui:bg-sidebar-primary ui:text-sidebar-primary-foreground">
                  <Logo />
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton asChild isActive={`/${currentPath}` === item.url} tooltip={item.name}>
                    <Link href={`/${params.project}${item.url}`}>{item.icon}</Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <UserMenu>
          <UserMenuTrigger image="" label={`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`} />
          <UserMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Theme</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem onClick={() => setTheme("light")}>
                      <SunIcon size={12} className="opacity-60" aria-hidden="true" />
                      <span>Light</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={() => setTheme("dark")}>
                      <MoonIcon size={12} className="opacity-60" aria-hidden="true" />
                      <span>Dark</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={() => setTheme("system")}>
                      <MonitorIcon size={12} className="opacity-60" aria-hidden="true" />
                      <span>System</span>
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => logout()}>
                <LogOut size={16} strokeWidth={2} className="ui-opacity-60" aria-hidden="true" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </UserMenuContent>
        </UserMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
