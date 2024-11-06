import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex flex-row items-center justify-between p-4 border-b border-b-tertiary">
        <Skeleton className="w-[76px] h-6" />

        <div className="flex flex-row items-center space-x-2">
          <Skeleton className="w-[79px] h-9" />
          <Skeleton className="w-[152px] h-9" />
        </div>
      </div>

      <div className="p-4 grid grid-cols-5 gap-4">
        <Skeleton className="rounded-md aspect-video" />
        <Skeleton className="rounded-md aspect-video" />
        <Skeleton className="rounded-md aspect-video" />
        <Skeleton className="rounded-md aspect-video" />
        <Skeleton className="rounded-md aspect-video" />
      </div>
    </div>
  );
}
