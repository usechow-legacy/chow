"use client";

import { Sidebar } from "../../ui/sidebar";
import { EntitiesSidebar } from "../entities/sidebar/sidebar";
import { Section } from "@repo/shared";
import { NavigationSidebar } from "./navigation-sidebar";

type Props = {
  children: React.ReactNode;
  sections?: Array<Section>;
};

export function AppSidebar({
  children,
  sections = undefined,
  ...props
}: Props & React.ComponentProps<typeof Sidebar>) {
  if (sections === undefined) {
    return <NavigationSidebar>{children}</NavigationSidebar>;
  }

  return (
    <Sidebar
      collapsible="icon"
      className="ui-overflow-hidden [&>[data-sidebar=sidebar]]:ui-flex-row"
      {...props}
    >
      <NavigationSidebar>{children}</NavigationSidebar>
      <EntitiesSidebar sections={sections} />
    </Sidebar>
  );
}
