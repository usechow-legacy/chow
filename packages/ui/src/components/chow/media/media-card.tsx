import dayjs from "dayjs";
import byteSize from "byte-size";
import { Media } from "@chow/shared";

type Props = {
  media: Media;
};

export function MediaCard({ media }: Props) {
  return (
    <div className="ui-flex ui-flex-col ui-space-y-2">
      <div className="ui-relative ui-w-full ui-rounded-md ui-aspect-video ui-h-full ui-bg-muted ui-transition-colors">
        <img
          src={media.url}
          alt={media.description}
          className="ui-object-contain ui-p-4 ui-h-full ui-w-full"
        />
      </div>

      <div className="ui-flex ui-flex-col ui-space-y-0.5 ui-px-2">
        <h2 className="ui-text-sm ui-text-left">{media.name}</h2>

        <div className="ui-flex ui-flex-row ui-space-x-2 ui-text-xs ui-items-center ui-justify-between ui-text-muted-foreground">
          <p>{byteSize(Number(media.size)).toString()}</p>

          <p>{dayjs(media.createdAt).format("DD, MMM YYYY")}</p>
        </div>
      </div>
    </div>
  );
}
