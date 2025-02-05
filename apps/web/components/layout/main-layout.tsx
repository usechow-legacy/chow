import { EntityTypes, Section } from "@chow/shared";
import AppSidebar from "@/components/layout/app-sidebar";
import { getCurrentAdmin } from "@/lib/services/admin.service";

type Props = {
  children: React.ReactNode;
  sections?: Array<Section>;
  entityType?: EntityTypes;
};

export default async function MainLayout({ children, sections = undefined, entityType = undefined }: Props) {
  // TODO: refactor from action to service with error handling
  const admin = await getCurrentAdmin();

  return (
    <AppSidebar sections={sections} entityType={entityType} admin={admin}>
      {children}
    </AppSidebar>
  );
}
