"use client";

import Link from "next/link";
import { Image, Layers, LogOut, MonitorIcon, MoonIcon, PanelsTopLeft, Plus, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  EntitiesSidebar,
  EntitiesSidebarContent,
  EntitiesSidebarEntity,
  EntitiesSidebarHeader,
  EntitiesSidebarSection,
  EntitiesSidebarSectionEmpty,
  Logo,
  NavigationSidebar,
  NavigationSidebarContent,
  NavigationSidebarFooter,
  NavigationSidebarHeader,
  NavigationSidebarItem,
  NavigationSidebarLogo,
  Sidebar,
  SidebarInset,
  SidebarProvider,
  UserMenu,
  UserMenuContent,
  UserMenuTrigger,
} from "@chow/ui";
import { useParams, usePathname } from "next/navigation";
import { Admin, EntityTypes, Section } from "@chow/shared";
import CreateEntityDialogForm from "../entities/create-entity-dialog-form";
import { logout } from "@/actions/auth.actions";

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
  children: React.ReactNode;
  admin: Admin;
  sections?: Array<Section>;
  entityType?: EntityTypes;
};

export default function AppSidebar({ children, admin, sections = undefined, entityType = undefined }: Props) {
  const params = useParams<{ project: string; entity?: string }>();
  const pathname = usePathname();
  const currentPath = pathname.split("/").at(2) || "models";
  const isSingleSidebar = sections === undefined || entityType === undefined;

  if (isSingleSidebar) {
    return (
      <SidebarProvider defaultOpen={false}>
        <NavigationSidebarComponent
          admin={admin}
          project={params.project}
          current={currentPath}
          hasEntitiesSidebar={!isSingleSidebar}
        />

        <SidebarInset>{children}</SidebarInset>
      </SidebarProvider>
    );
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "20rem",
          "--sidebar-width-mobile": "20rem",
        } as React.CSSProperties
      }
    >
      <Sidebar collapsible="icon" className="overflow-hidden *:data-[sidebar=sidebar]:flex-row border-none!">
        <NavigationSidebarComponent
          admin={admin}
          project={params.project}
          current={currentPath}
          hasEntitiesSidebar={!isSingleSidebar}
        />

        <EntitiesSidebar>
          <EntitiesSidebarHeader title="Entities">
            <div>
              <CreateEntityDialogForm project={params.project} entityType={entityType}>
                <Plus size={16} /> <span className="sr-only">Add Project</span>
              </CreateEntityDialogForm>
            </div>
          </EntitiesSidebarHeader>

          <EntitiesSidebarContent>
            {sections.map((section) => (
              <EntitiesSidebarSection key={section.physicalName} title={section.logicalName}>
                {section.entities && section.entities.length > 0 ? (
                  section.entities.map((entity) => (
                    <EntitiesSidebarEntity
                      key={entity.physicalName}
                      isActive={!!params.entity && params.entity === entity.physicalName}
                    >
                      <Link href={`/${params.project}/${entityType}/${entity.physicalName}`}>
                        <Layers className="size-4" />
                        <p>{entity.logicalName}</p>
                      </Link>
                    </EntitiesSidebarEntity>
                  ))
                ) : (
                  <EntitiesSidebarSectionEmpty key={section.physicalName} />
                )}
              </EntitiesSidebarSection>
            ))}
          </EntitiesSidebarContent>
        </EntitiesSidebar>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}

function NavigationSidebarComponent({
  admin,
  hasEntitiesSidebar,
  project,
  current,
}: {
  admin: Admin;
  hasEntitiesSidebar: boolean;
  project: string;
  current: string;
}) {
  const { setTheme } = useTheme();

  return (
    <NavigationSidebar hasEntitiesSidebar={hasEntitiesSidebar}>
      <NavigationSidebarHeader>
        <Link href="/" className="p-0 border-none">
          <NavigationSidebarLogo>
            <Logo />
          </NavigationSidebarLogo>
        </Link>
      </NavigationSidebarHeader>

      <NavigationSidebarContent>
        {items.map((item) => (
          <NavigationSidebarItem key={item.id} name={item.name} isActive={`/${current}` === item.url}>
            <Link href={`/${project}${item.url}`}>{item.icon}</Link>
          </NavigationSidebarItem>
        ))}
      </NavigationSidebarContent>

      <NavigationSidebarFooter>
        <NavigationSidebarItem name="User settings" isActive={false}>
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
        </NavigationSidebarItem>
      </NavigationSidebarFooter>
    </NavigationSidebar>
  );
}
