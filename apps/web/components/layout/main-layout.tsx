import Sidebar from "@/components/layout/sidebar";
import { getCurrentAdmin } from "@/lib/services/admin.service";
import { EntityTypes, Section } from "@chow/shared";

type Props = {
  children: React.ReactNode;
  sections?: Array<Section>;
  entityType?: EntityTypes;
};

export default async function MainLayout({ children, sections = undefined, entityType = undefined }: Props) {
  // TODO: refactor from action to service with error handling
  const admin = await getCurrentAdmin();

  return (
    <Sidebar sections={sections} entityType={entityType} admin={admin}>
      {children}
    </Sidebar>
  );
}
