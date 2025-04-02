import { logout } from "@/actions/auth.actions";
import { Admin, Project } from "@chow/shared";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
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
import {
  Image,
  Layers,
  LogOutIcon,
  MonitorIcon,
  MoonIcon,
  PaletteIcon,
  PanelsTopLeft,
  SettingsIcon,
  SunIcon,
  User,
} from "lucide-react";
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
  projects: Array<Project>;
};

export function IconSidebar({ admin, projects }: Props) {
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
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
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
            <DropdownMenuLabel className="text-xs uppercase text-muted-foreground font-medium tracking-wide">
              Switch Project
            </DropdownMenuLabel>

            <div>
              {projects.map((project) => (
                <DropdownMenuItem key={project.id} className="cursor-pointer px-2">
                  <div className="flex items-center gap-3 w-full">
                    <div className="relative">
                      <Avatar className="rounded-md size-10">
                        <AvatarImage
                          className="object-contain w-full bg-muted"
                          src={project.logo?.path}
                          alt={project.logicalName}
                        />
                        <AvatarFallback>{project.logicalName.at(0)}</AvatarFallback>
                      </Avatar>
                    </div>

                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{project.logicalName}</span>

                      <span className="text-xs text-muted-foreground">{project.physicalName}</span>
                    </div>

                    <div className="ml-auto">
                      <div className="size-2 rounded-full bg-primary"></div>
                    </div>
                  </div>
                </DropdownMenuItem>
              ))}
            </div>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <div className="inline-flex gap-2">
                    <PaletteIcon className="size-4 opacity-60" aria-hidden="true" />
                    <span>Theme</span>
                  </div>
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem onClick={() => setTheme("light")}>
                      <SunIcon className="size-4 opacity-60" aria-hidden="true" />
                      <span>Light</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={() => setTheme("dark")}>
                      <MoonIcon className="size-4 opacity-60" aria-hidden="true" />
                      <span>Dark</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={() => setTheme("system")}>
                      <MonitorIcon className="size-4 opacity-60" aria-hidden="true" />
                      <span>System</span>
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem>
                <SettingsIcon className="size-4 opacity-60" aria-hidden="true" />
                <span>Team Settings</span>
              </DropdownMenuItem>

              <DropdownMenuItem>
                <User className="size-4 opacity-60" aria-hidden="true" />
                <span>Profile</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={() => logout()}>
              <LogOutIcon className="size-4 opacity-60" aria-hidden="true" />
              <span>Sign Out</span>
            </DropdownMenuItem>
          </UserMenuContent>
        </UserMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
