import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col w-full h-full">
      <div className="px-4 py-2 border-b border-b-tertiary">
        <Skeleton className="w-full h-6" />
      </div>
    </div>
  );
}
