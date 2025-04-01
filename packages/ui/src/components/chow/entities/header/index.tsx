import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { EntityTypes } from "@chow/shared";
import { Children } from "react";
import { twMerge } from "tailwind-merge";

type Props = {
  children?: React.ReactNode;
};

export function EntitiesHeader({ children = null }: Props) {
  return (
    <header className="ui:flex ui:flex-row ui:items-center ui:justify-between ui:shrink-0 ui:w-full ui:gap-2 ui:px-4 ui:py-2 ui:border-b ui:transition-[width,height] ui:ease-linear ui:group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      {children}
    </header>
  );
}

type EntitiesHeaderPathProps = {
  children: React.ReactNode;
  entityType: EntityTypes;
  section: string;
  className?: string;
};

export function EntitiesHeaderPath({
  children,
  entityType,
  section,
}: EntitiesHeaderPathProps) {
  return (
    <div className="ui:flex ui:items-center ui:gap-2">
      <SidebarTrigger className="ui:size-4 ui:text-muted-foreground ui:cursor-pointer ui:ml-1" />

      <Separator orientation="vertical" className="ui:mr-2 ui:h-4" />

      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="ui:hidden ui:md:block">
            <BreadcrumbPage className="ui:text-muted-foreground">
              {entityType}
            </BreadcrumbPage>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="ui:hidden ui:md:block" />
          <BreadcrumbItem className="ui:hidden ui:md:block">
            <BreadcrumbPage className="ui:text-muted-foreground">
              {section}
            </BreadcrumbPage>
          </BreadcrumbItem>
          {Children.map(children, (child) => (
            <>
              <BreadcrumbSeparator className="ui:hidden ui:md:block" />
              <BreadcrumbItem className="ui:text-foreground">
                {child}
              </BreadcrumbItem>
            </>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}

type EntitiesHeaderActionsProps = {
  children: React.ReactNode;
  className?: string;
};

export function EntitiesHeaderActions({
  children,
  className = "",
}: EntitiesHeaderActionsProps) {
  return (
    <div className={twMerge("ui:inline-flex ui:gap-2", className)}>
      {children}
    </div>
  );
}
