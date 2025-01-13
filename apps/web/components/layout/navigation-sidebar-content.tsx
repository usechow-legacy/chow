"use client";

import { SidebarMenu, NavigationSidebarItem } from "@repo/ui";
import { Image, Layers, PanelsTopLeft } from "lucide-react";
import { useParams, usePathname } from "next/navigation";
import React from "react";

const items = [
  {
    id: 0,
    name: "Models",
    url: "/models",
    icon: Layers,
  },
  {
    id: 1,
    name: "Pages",
    url: "/pages",
    icon: PanelsTopLeft,
  },
  {
    id: 2,
    name: "Media",
    url: "/media",
    icon: Image,
  },
];

export default function NavigationSidebarContent() {
  const params = useParams<{ project: string }>();
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {items.map((item) => (
        <NavigationSidebarItem
          key={item.id}
          id={item.id}
          name={item.name}
          url={`/${params.project}${item.url}`}
          icon={item.icon}
          isActive={`/${pathname.split("/").at(2)}` === item.url}
        />
      ))}
    </SidebarMenu>
  );
}
