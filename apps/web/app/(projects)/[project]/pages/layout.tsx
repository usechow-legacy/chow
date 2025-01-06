import { EntitiesSidebar, SidebarInset, SidebarProvider } from "@repo/ui";

export default async function Layout(props: { children: React.ReactNode; params: Promise<{ project: string }> }) {
  const params = await props.params;

  const { children } = props;

  return (
    <SidebarProvider>
      <EntitiesSidebar />

      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
