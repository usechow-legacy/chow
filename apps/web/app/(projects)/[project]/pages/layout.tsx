import { getEntities } from "@/lib/services/entities.service";
import { AppSidebar, SidebarInset, SidebarProvider } from "@repo/ui";

export default async function Layout(props: { children: React.ReactNode; params: Promise<{ project: string }> }) {
  const params = await props.params;
  const { children } = props;
  const entities = await getEntities({ type: "pages", project: params.project });

  return (
    <SidebarProvider>
      <AppSidebar currentUrl="/models" sections={[{ id: 0, label: "No section", entities }]} />

      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
