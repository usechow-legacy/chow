import { getAdminProjects } from "@/actions/projects.actions";
import Sidebar from "@/components/layout/sidebar";
import { getCurrentAdmin } from "@/lib/services/admin.service";
import { EntityTypes, Section } from "@chow/shared";

type Props = {
  children: React.ReactNode;
  sections?: Array<Section>;
  entityType?: EntityTypes;
};

export default async function MainLayout({ children, sections = undefined, entityType = undefined }: Props) {
  const admin = await getCurrentAdmin();
  const projects = await getAdminProjects();

  return (
    <Sidebar sections={sections} entityType={entityType} admin={admin} projects={projects}>
      {children}
    </Sidebar>
  );
}
