import { Media } from "@/lib/entities/media.entity";
import { cn } from "@/lib/utils";
import dayjs from "dayjs";
import { filesize } from "filesize";
import Image from "next/image";

export default function MediaCard({ media, className = "" }: { media: Media; className?: string }) {
  return (
    <div className="flex flex-col space-y-2">
      <div
        className={cn(
          "border border-transparent relative w-full rounded-md bg-secondary aspect-video transition-colors",
          className,
        )}
      >
        <Image src={media.url} alt={media.description} fill className="object-contain p-4" />
      </div>

      <div className="flex flex-col space-y-0.5 px-2">
        <h2 className="text-sm">{media.name}</h2>

        <div className="flex flex-row space-x-2 text-xs items-center justify-between text-dark-gray">
          <p>{filesize(media.size)}</p>

          <p>{dayjs(media.createdAt).format("DD, MMM YYYY")}</p>
        </div>
      </div>
    </div>
  );
}
