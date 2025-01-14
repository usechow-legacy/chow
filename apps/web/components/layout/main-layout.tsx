import { EntitiesHeader, SidebarInset, SidebarProvider } from "@repo/ui";
import { EntityTypes, EntityTypesEnum, Section } from "@repo/shared";
import AppSidebar from "@/components/layout/app-sidebar";

type Props = {
  children: React.ReactNode;
  sections?: Array<Section>;
  entityType?: EntityTypes;
};

export default function MainLayout({ children, sections = undefined, entityType = undefined }: Props) {
  console.log(sections, entityType);

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "20rem",
          "--sidebar-width-mobile": "20rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar sections={sections} />

      <SidebarInset>
        {entityType === EntityTypesEnum.MODELS || (entityType === EntityTypesEnum.PAGES && <EntitiesHeader />)}

        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
