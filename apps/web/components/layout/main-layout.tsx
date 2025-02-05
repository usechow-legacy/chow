import { SidebarInset, SidebarProvider } from "@chow/ui";
import { EntityTypes, Section } from "@chow/shared";
import AppSidebar from "@/components/layout/app-sidebar";

type Props = {
  children: React.ReactNode;
  sections?: Array<Section>;
  entityType?: EntityTypes;
};

export default function MainLayout({ children, sections = undefined, entityType = undefined }: Props) {
  return (
    <AppSidebar sections={sections} entityType={entityType}>
      {children}
    </AppSidebar>
  );
}
