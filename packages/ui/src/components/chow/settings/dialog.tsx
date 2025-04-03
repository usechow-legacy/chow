"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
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
  LucideProps,
  Plug,
  Settings,
  Sliders,
  User,
  Users,
} from "lucide-react";
import React from "react";
import {
  SettingsCard,
  SettingsCardContent,
  SettingsCardFooter,
  SettingsCardHeader,
} from "./settings-card";

enum NAV_ITEMS {
  PERSONAL_INFORMATION = "personalInformation",
  SECURITY = "security",
  PREFERENCES = "preferences",
  NOTIFICATIONS = "notifications",
  GENERAL = "general",
  TEAM = "team",
  BILLING = "billing",
  INTEGRATIONS = "integrations",
  ANALYTICS = "analytics",
}

export type NavItem = {
  id: NAV_ITEMS;
  name: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
};

export const navItems: {
  user: Array<NavItem>;
  project: Array<NavItem>;
} = {
  user: [
    {
      id: NAV_ITEMS.PERSONAL_INFORMATION,
      name: "Personal Information",
      icon: User,
    },
    { id: NAV_ITEMS.SECURITY, name: "Security & Access", icon: Lock },
    { id: NAV_ITEMS.PREFERENCES, name: "Preferences", icon: Sliders },
    { id: NAV_ITEMS.NOTIFICATIONS, name: "Notifications", icon: Bell },
  ],
  project: [
    { id: NAV_ITEMS.GENERAL, name: "General", icon: Settings },
    { id: NAV_ITEMS.TEAM, name: "Team", icon: Users },
    { id: NAV_ITEMS.BILLING, name: "Billing", icon: CreditCard },
    { id: NAV_ITEMS.INTEGRATIONS, name: "Integrations", icon: Plug },
    { id: NAV_ITEMS.ANALYTICS, name: "Analytics", icon: BarChart3 },
  ],
};

const renderActivePanel = (item: { id: string; name: string }) => {
  switch (item.id) {
    case NAV_ITEMS.PERSONAL_INFORMATION:
      return (
        <div className="ui:flex ui:flex-col ui:gap-8">
          <SettingsCard>
            <div className="ui:pt-6 ui:inline-flex ui:w-full ui:items-center ui:justify-between">
              <SettingsCardHeader
                title="Avatar"
                description="Click on the avatar to upload from your files."
                className="ui:pt-0 ui:w-full"
              />

              <SettingsCardContent>
                <div className="ui:size-12 ui:bg-muted ui:rounded-full"></div>
              </SettingsCardContent>
            </div>

            <SettingsCardFooter description="Please use a valid email address." />
          </SettingsCard>

          <SettingsCard>
            <SettingsCardHeader
              title="Name"
              description="Please enter your full name, or a display name."
            />

            <SettingsCardContent>
              <Input placeholder="Bojack Horseman" />
            </SettingsCardContent>

            <SettingsCardFooter
              description="Please use 32 characters at maximum."
              hasAction
            />
          </SettingsCard>

          <SettingsCard>
            <SettingsCardHeader
              title="Email"
              description="Enter the email address you want to use to log in."
            />

            <SettingsCardContent>
              <Input placeholder="bojack@horseman.com" />
            </SettingsCardContent>

            <SettingsCardFooter
              description="Please use a valid email address."
              hasAction
            />
          </SettingsCard>
        </div>
      );
    case NAV_ITEMS.SECURITY:
      return item.name;
    case NAV_ITEMS.PREFERENCES:
      return item.name;
    case NAV_ITEMS.NOTIFICATIONS:
      return item.name;
    case NAV_ITEMS.GENERAL:
      return item.name;
    case NAV_ITEMS.TEAM:
      return item.name;
    case NAV_ITEMS.BILLING:
      return item.name;
    case NAV_ITEMS.INTEGRATIONS:
      return item.name;
    case NAV_ITEMS.ANALYTICS:
      return item.name;
    default:
      throw new Error(`Item not found: ${item.id}`);
  }
};

type SettingsDialogProps = {
  children: React.ReactNode;
};

export function SettingsDialog({ children }: SettingsDialogProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {children}
    </Dialog>
  );
}

type SettingsDialogTriggerProps = {
  children: React.ReactNode;
};

export function SettingsDialogTrigger({
  children,
}: SettingsDialogTriggerProps) {
  return (
    <DialogTrigger asChild className="ui:w-full ui:cursor-pointer">
      {children}
    </DialogTrigger>
  );
}

type SettingsDialogContentProps = {
  children: React.ReactNode;
  active: NavItem;
  setActive: React.Dispatch<React.SetStateAction<NavItem>>;
};

export function SettingsDialogContent({
  children,
  active,
  setActive,
}: SettingsDialogContentProps) {
  return (
    <DialogContent className="ui:overflow-hidden ui:p-0 ui:md:max-h-[500px] ui:md:max-w-[700px] ui:lg:max-w-[800px]">
      <DialogTitle className="ui:sr-only">Settings</DialogTitle>
      <DialogDescription className="ui:sr-only">
        Customize your settings here.
      </DialogDescription>

      <SidebarProvider className="ui:items-start">
        <Sidebar
          collapsible="none"
          className="ui:hidden ui:md:flex ui:border-r ui:border-sidebar-border"
        >
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>User</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.user.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={item.id === active.id}
                        onClick={() => {
                          setActive(item);
                        }}
                      >
                        <item.icon className="ui:size-4" />
                        <span>{item.name}</span>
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
                  {navItems.project.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton
                        isActive={item.id === active.id}
                        onClick={() => {
                          setActive(item);
                        }}
                      >
                        <item.icon className="ui:size-4" />
                        <span>{item.name}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <main className="ui:flex ui:h-[480px] ui:flex-1 ui:flex-col ui:overflow-hidden">
          <header className="ui:flex ui:py-4 ui:shrink-0 ui:items-center ui:gap-2 ui:transition-[width,height] ui:ease-linear ui:group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
            <div className="ui:flex ui:items-center ui:gap-2 ui:px-4">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem className="ui:hidden ui:md:block">
                    <BreadcrumbLink href="#">Settings</BreadcrumbLink>
                  </BreadcrumbItem>

                  <BreadcrumbSeparator className="ui:hidden ui:md:block" />

                  <BreadcrumbItem>
                    <BreadcrumbPage>{active.name}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>

          <div className="ui:flex ui:flex-1 ui:flex-col ui:gap-4 ui:overflow-y-auto ui:p-4 ui:pt-0">
            {children}
          </div>
        </main>
      </SidebarProvider>
    </DialogContent>
  );
}
