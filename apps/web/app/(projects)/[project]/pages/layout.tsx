import { AppSidebar, SidebarInset, SidebarProvider } from "@repo/ui";

export default async function Layout(props: { children: React.ReactNode; params: Promise<{ project: string }> }) {
  const { children } = props;

  return (
    <SidebarProvider>
      <AppSidebar currentUrl="/models" entities={true} />

      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
