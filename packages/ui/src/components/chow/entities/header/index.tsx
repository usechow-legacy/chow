import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { EntityTypesEnum } from "@repo/shared";

type Props = { entityType: EntityTypesEnum; section: string; entity: string };

export function EntitiesHeader({ entityType, section, entity }: Props) {
  return (
    <header className="ui-flex ui-shrink-0 ui-items-center ui-gap-2 ui-py-2 ui-border-b ui-transition-[width,height] ui-ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:ui-h-12">
      <div className="ui-flex ui-items-center ui-gap-2 ui-px-4">
        <SidebarTrigger className="ui-ml-1" />
        <Separator orientation="vertical" className="ui-mr-2 ui-h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="ui-hidden md:ui-block">
              <BreadcrumbPage className="ui-text-muted-foreground">
                {entityType}
              </BreadcrumbPage>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="ui-hidden md:ui-block" />
            <BreadcrumbItem className="ui-hidden md:ui-block">
              <BreadcrumbPage className="ui-text-muted-foreground">
                {section}
              </BreadcrumbPage>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="ui-hidden md:ui-block" />
            <BreadcrumbItem>
              <BreadcrumbPage>{entity}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  );
}
