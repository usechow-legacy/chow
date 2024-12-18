import { getMedia } from "@/actions/media.actions";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import ModelContextProvider from "@/contexts/model.context";
import { MixerHorizontalIcon, PlusIcon } from "@radix-ui/react-icons";
import ColumnsHiding from "./components/columns-hiding";
import ContentSheet from "./content/components/content-sheet";
import ModelSheet from "./components/model-sheet";
import Pagination from "./components/pagination";
import { getEntityByName } from "@/lib/services/entities.service";
import { readContent } from "@/lib/services/content.service";
import { EntityTypesEnum } from "@/lib/types/entity-types";

export default async function Layout(
  props: Readonly<{
    children: React.ReactNode;
    params: { project: string; model: string };
  }>,
) {
  const params = await props.params;

  const { children } = props;

  const entity = await getEntityByName({ type: "models", project: params.project, entityName: params.model });
  const media = await getMedia(params.project);

  if (!media || !media.success || !media.data) {
    throw new Error("Failed to fetch model data, add error handlers here");
  }

  // const content = await getContent(params.project, params.model, 0, 1);
  const content = await readContent({
    project: params.project,
    entityType: EntityTypesEnum.MODELS,
    entity: params.model,
  });

  return (
    <ModelContextProvider value={{ project: params.project, model: entity, models: [], media: media.data || [] }}>
      <div className="grid grid-cols-1 grid-rows-[auto_1fr_auto] max-h-full h-full">
        <div className="flex flex-row items-center justify-between px-4">
          <div className="flex flex-row items-baseline space-x-1.5">
            <h2 className="font-medium">{entity.logicalName}</h2>
            <p className="text-xs text-dark-gray">#{entity.physicalName}</p>
          </div>

          <TooltipProvider delayDuration={100}>
            <div className="flex flex-row h-full items-center">
              <div className="flex flex-row space-x-2 text-dark-gray">
                <ColumnsHiding />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <div>
                      <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal" disabled>
                        <MixerHorizontalIcon className="size-3.5" /> <span>Filters</span>
                      </Button>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" align="center">
                    Filters - Coming Soon
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className="py-1.5 pl-3 pr-6">
                <Separator orientation="vertical" />
              </div>

              <div className="flex flex-row space-x-2 py-4">
                <ModelSheet project={params.project} entity={entity} />

                <ContentSheet model={entity}>
                  <Button className="flex flex-row space-x-1.5">
                    <PlusIcon className="size-3.5" /> <span>New Item</span>
                  </Button>
                </ContentSheet>
              </div>
            </div>
          </TooltipProvider>
        </div>

        <div className="overflow-y-auto no-scrollbar border-y border-y-tertiary">{children}</div>

        <Pagination total={content.pagination.total} />
      </div>
    </ModelContextProvider>
  );
}
