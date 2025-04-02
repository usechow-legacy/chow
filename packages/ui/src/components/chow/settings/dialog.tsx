"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import {
  BarChart3,
  Bell,
  CreditCard,
  Lock,
  Plug,
  Settings,
  Sliders,
  User,
  Users,
} from "lucide-react";
import React from "react";
const data = {
  user: [
    { name: "Personal Information", icon: User },
    { name: "Security & Access", icon: Lock },
    { name: "Notifications", icon: Bell },
    { name: "Preferences", icon: Sliders },
  ],
  project: [
    { name: "General", icon: Settings },
    { name: "Team", icon: Users },
    { name: "Billing", icon: CreditCard },
    { name: "Integrations", icon: Plug },
    { name: "Analytics", icon: BarChart3 },
  ],
};

export function SettingsDialog() {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">Open Dialog</Button>
      </DialogTrigger>

      <DialogContent className="ui:overflow-hidden ui:p-0 ui:md:max-h-[500px] ui:md:max-w-[700px] ui:lg:max-w-[800px]">
        <DialogTitle className="ui:sr-only">Settings</DialogTitle>
        <DialogDescription className="ui:sr-only">
          Customize your settings here.
        </DialogDescription>

        <SidebarProvider className="ui:items-start">
          <Sidebar collapsible="none" className="ui:hidden ui:md:flex">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>User</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {data.user.map((item) => (
                      <SidebarMenuItem key={item.name}>
                        <SidebarMenuButton asChild>
                          <a href="#">
                            <item.icon className="ui:size-4" />
                            <span>{item.name}</span>
                          </a>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              <SidebarGroup>
                <SidebarGroupLabel>Project</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {data.project.map((item) => (
                      <SidebarMenuItem key={item.name}>
                        <SidebarMenuButton asChild>
                          <a href="#">
                            <item.icon className="ui:size-4" />
                            <span>{item.name}</span>
                          </a>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>

          <main className="ui:flex ui:h-[480px] ui:flex-1 ui:flex-col ui:overflow-hidden">
            <header className="ui:flex ui:h-16 ui:shrink-0 ui:items-center ui:gap-2 ui:transition-[width,height] ui:ease-linear ui:group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
              <div className="ui:flex ui:items-center ui:gap-2 ui:px-4">
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem className="ui:hidden ui:md:block">
                      <BreadcrumbLink href="#">Settings</BreadcrumbLink>
                    </BreadcrumbItem>

                    <BreadcrumbSeparator className="ui:hidden ui:md:block" />

                    <BreadcrumbItem>
                      <BreadcrumbPage>Messages & media</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>
            </header>
            <div className="ui:flex ui:flex-1 ui:flex-col ui:gap-4 ui:overflow-y-auto ui:p-4 ui:pt-0">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className="ui:aspect-video ui:max-w-3xl ui:rounded-xl ui:bg-muted/50"
                />
              ))}
            </div>
          </main>
        </SidebarProvider>
      </DialogContent>
    </Dialog>
  );
}
