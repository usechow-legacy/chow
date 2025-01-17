import { SidebarInset, SidebarProvider } from "@repo/ui";
import { EntityTypes, Section } from "@repo/shared";
import AppSidebar from "@/components/layout/app-sidebar";

type Props = {
  children: React.ReactNode;
  sections?: Array<Section>;
  entityType?: EntityTypes;
};

export default function MainLayout({ children, sections = undefined, entityType = undefined }: Props) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "20rem",
          "--sidebar-width-mobile": "20rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar sections={sections} entityType={entityType} />

      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
