import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Textarea } from "@/components/ui/textarea";
import { Plus } from "lucide-react";

export function PagesEditor({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      side="right"
      style={
        {
          // "--sidebar-width": "24rem",
          // "--sidebar-width-mobile": "24rem",
        }
      }
      collapsible="none"
      className="ui-border-l"
      {...props}
    >
      <SidebarHeader className="ui-space-y-4">
        <div>
          <p className="ui-font-medium">Articles</p>
          <span className="ui-text-sm">
            Update your page’s metadata and fields.
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Metadata</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="ui-px-2">
              <SidebarMenuItem>
                <InfoInput
                  logicalName="Name"
                  physicalName="name"
                  placeholder="Articles"
                />
              </SidebarMenuItem>

              <SidebarMenuItem>
                <InfoInput
                  logicalName="Identifier"
                  physicalName="identifier"
                  placeholder="#articles"
                />
              </SidebarMenuItem>

              <SidebarMenuItem>
                <InfoInput
                  logicalName="Section"
                  physicalName="section"
                  placeholder="Select a section"
                />
              </SidebarMenuItem>

              <SidebarMenuItem>
                <InfoInput
                  logicalName="Description"
                  physicalName="description"
                  placeholder="Page description"
                >
                  <Textarea
                    placeholder="Page description"
                    className="ui-col-span-3 ui-resize-none"
                  />
                </InfoInput>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Fields</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarGroupAction>
              <Plus />
            </SidebarGroupAction>

            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>Title</SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton>Description</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

type InfoInputProps = {
  logicalName: string;
  physicalName: string;
  placeholder: string;
  type?: string;
  children?: React.ReactNode;
};

export function InfoInput({
  logicalName,
  physicalName,
  placeholder,
  type = "text",
  children = undefined,
}: InfoInputProps) {
  return (
    <div className="ui-grid ui-grid-cols-4 ui-gap-x-2">
      <Label
        htmlFor={physicalName}
        className="ui-mt-3 ui-text-muted-foreground"
      >
        {logicalName}
      </Label>

      {children ? (
        children
      ) : (
        <Input
          id={physicalName}
          placeholder={placeholder}
          type={type}
          className="ui-col-span-3"
        />
      )}
    </div>
  );
}
