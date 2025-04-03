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
  navItems,
  SettingsDialog,
  SettingsDialogContent,
  SettingsDialogTrigger,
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
  PlusIcon,
  SettingsIcon,
  SunIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";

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
  const [active, setActive] = useState(navItems.user.at(0)!);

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
            <DropdownMenuLabel className="w-full inline-flex items-center justify-between text-xs uppercase text-muted-foreground font-medium tracking-wide">
              Switch Project
              <Link href="/new-project">
                <PlusIcon className="size-4 opacity-60 hover:opacity-100 transition-colors" />
              </Link>
            </DropdownMenuLabel>

            <div className="flex flex-col gap-1">
              {projects.map((project) => (
                <DropdownMenuItem key={project.id} className="cursor-pointer" asChild>
                  <Link href={`/${project.physicalName}/models`}>
                    <div className="flex items-center gap-3 w-full">
                      <div className="relative">
                        <Avatar className="rounded-md size-10">
                          <AvatarImage
                            className="object-contain w-full p-1 bg-muted"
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

                      {project.physicalName === params.project && (
                        <div className="ml-auto pr-1">
                          <div className="size-2 rounded-full bg-primary"></div>
                        </div>
                      )}
                    </div>
                  </Link>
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

            <SettingsDialog>
              <SettingsDialogTrigger>
                <DropdownMenuItem
                  onClick={(event) => {
                    event.preventDefault();
                  }}
                  className="inline-flex"
                >
                  <SettingsIcon className="size-4 opacity-60" aria-hidden="true" />
                  <span>Settings</span>
                </DropdownMenuItem>
              </SettingsDialogTrigger>

              <SettingsDialogContent active={active} setActive={setActive}>
                {active.name}
              </SettingsDialogContent>
            </SettingsDialog>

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
