import { Image, Layers, PanelsTopLeft, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../../components/ui/sidebar";

const items = [
  {
    title: "Models",
    url: "/models",
    icon: Layers,
  },
  {
    title: "Pages",
    url: "/pages",
    icon: PanelsTopLeft,
  },
  {
    title: "Media",
    url: "/media",
    icon: Image,
  },
];

type Props = {
  currentUrl: string;
};

export function Navigation({ currentUrl }: Props) {
  return (
    <Sidebar className="ui-w-min">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={item.url === currentUrl}>
                    <a href={item.url}>
                      <item.icon />
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenuButton asChild>
          <a href={"#"}>
            <Settings />
          </a>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
