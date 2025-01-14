import { getSections } from "@/actions/sections.actions";
import { getEntities } from "@/lib/services/entities.service";
import { Entity, EntityTypesEnum, Section } from "@repo/shared";
import {
  EntitiesHeader,
  Logo,
  NavigationSidebar,
  NavigationSidebarContent,
  NavigationSidebarFooter,
  NavigationSidebarHeader,
  NavigationSidebarItem,
  SidebarInset,
  SidebarProvider,
} from "@repo/ui";
import { Image, Layers, PanelsTopLeft, Settings } from "lucide-react";
import Link from "next/link";

const items = [
  {
    id: 0,
    name: "Models",
    url: "/models",
    icon: <Layers />,
  },
  {
    id: 1,
    name: "Pages",
    url: "/pages",
    icon: <PanelsTopLeft />,
  },
  {
    id: 2,
    name: "Media",
    url: "/media",
    icon: <Image />,
  },
];

export default async function Layout(props: { children: React.ReactNode; params: Promise<{ project: string }> }) {
  const params = await props.params;
  const { children } = props;

  const sections = await getSections({ type: EntityTypesEnum.PAGES, project: params.project });
  const entities = await getEntities({ type: EntityTypesEnum.PAGES, project: params.project });

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "20rem",
          "--sidebar-width-mobile": "20rem",
        } as React.CSSProperties
      }
    >
      <NavigationSidebar>
        <NavigationSidebarHeader>
          <Link href="/" className="ui-p-0 ui-border-none">
            <div className="ui-flex ui-aspect-square ui-size-8 ui-items-center ui-justify-center ui-rounded-lg ui-bg-sidebar-primary ui-text-sidebar-primary-foreground">
              <Logo />
            </div>
          </Link>
        </NavigationSidebarHeader>

        <NavigationSidebarContent>
          {items.map((item) => (
            <NavigationSidebarItem key={item.id} name={item.name} isActive={item.url === "/models"}>
              <Link href={item.url}>{item.icon}</Link>
            </NavigationSidebarItem>
          ))}
        </NavigationSidebarContent>

        <NavigationSidebarFooter>
          <NavigationSidebarItem name="Settings" isActive={false}>
            <Link href="/settings">
              <Settings />
            </Link>
          </NavigationSidebarItem>
        </NavigationSidebarFooter>
      </NavigationSidebar>

      <SidebarInset>
        <EntitiesHeader />

        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}

function linkEntitiesToSections(sections: Array<Section>, entities: Array<Entity>) {
  const sectionsWithEntities: Array<Section> = sections.map((section) => ({
    ...section,
    entities: [],
  }));
  const sectionsMap = new Map(sectionsWithEntities.map((section) => [section.id, section]));

  entities.forEach((entity) => {
    const section = entity.section && sectionsMap.has(entity.section) ? sectionsMap.get(entity.section) : null;

    if (section && section.entities) {
      section.entities.push(entity);
    }
  });

  return sectionsWithEntities;
}
