import { getSections } from "@/actions/sections.actions";
import { getEntities } from "@/lib/services/entities.service";
import { Entity, EntityTypesEnum, Section } from "@repo/shared";
import {
  AppSidebar,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Separator,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@repo/ui";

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
      <AppSidebar currentUrl="/models" sections={linkEntitiesToSections(sections, entities)} />

      <SidebarInset>
        <header className="flex shrink-0 items-center gap-2 py-2 border-b transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbPage className="text-muted-foreground">Pages</BreadcrumbPage>
                </BreadcrumbItem>

                <BreadcrumbSeparator className="hidden md:block" />

                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbPage className="text-muted-foreground">Blog</BreadcrumbPage>
                </BreadcrumbItem>

                <BreadcrumbSeparator className="hidden md:block" />

                <BreadcrumbItem>
                  <BreadcrumbPage>Articles</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        {children}
      </SidebarInset>

      {/* <PagesEditor /> */}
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
