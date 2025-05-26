import dayjs from "dayjs";
import byteSize from "byte-size";
import { IMAGES_TYPES, Media } from "@chow/shared";
import { cn } from "@/lib/utils";
import { FileIcon } from "lucide-react";

type Props = {
  media: Media;
  active?: boolean;
};

export function MediaCard({ media, active = false }: Props) {
  return (
    <div className="ui:flex ui:flex-col ui:space-y-2">
      <div
        className={cn(
          "ui:relative ui:w-full ui:rounded-md ui:aspect-video ui:h-full ui:bg-muted ui:transition-colors ui:ring-1 ui:ring-input ui:ring-inset",
          active && "ui:border-ring ui:ring-ring/50 ui:ring-[3px]",
        )}
      >
        {IMAGES_TYPES.includes(media.mediaTypeId) ? (
          <img
            src={media.url}
            alt={media.description}
            className="ui:object-contain ui:p-4 ui:h-full ui:w-full"
          />
        ) : (
          <div className="ui:absolute ui:w-full ui:h-full flex ui:items-center ui:justify-center">
            <FileIcon className="ui:text-muted-foreground" />
          </div>
        )}
      </div>

      <div className="ui:flex ui:flex-col ui:space-y-0.5 ui:px-2">
        <h2 className="ui:text-sm ui:text-left">{media.name}</h2>

        <div className="ui:flex ui:flex-row ui:space-x-2 ui:text-xs ui:items-center ui:justify-between ui:text-muted-foreground">
          <p>{byteSize(Number(media.size)).toString()}</p>

          <p>{dayjs(media.createdAt).format("DD, MMM YYYY")}</p>
        </div>
      </div>
    </div>
  );
}
