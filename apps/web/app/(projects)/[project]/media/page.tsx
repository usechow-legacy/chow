import { getMedia } from "@/actions/media.actions";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CaretSortIcon, ImageIcon, MixerHorizontalIcon, PlusIcon } from "@radix-ui/react-icons";
import MediaCard from "./components/media-card";
import MediaDialog from "./components/media-dialog";

export default async function Page(props: { params: Promise<{ project: string }> }) {
  const params = await props.params;
  const media = await getMedia(params.project);
  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between p-4 border-b border-b-tertiary">
        <div className="flex flex-row items-baseline space-x-1.5">
          <h2 className="font-medium cursor-pointer select-none">Your Files</h2>
        </div>

        <div className="flex flex-row h-full items-center">
          <div className="flex flex-row space-x-2 text-dark-gray">
            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal" disabled>
              <MixerHorizontalIcon className="size-3.5" /> <span>Filters</span>
            </Button>
          </div>

          <div className="py-1.5 pl-3 pr-6">
            <Separator orientation="vertical" />
          </div>

          <div className="flex flex-row space-x-2">
            <MediaDialog>
              <Button className="flex flex-row space-x-1.5">
                <PlusIcon className="size-3.5" />
                <span>Upload media</span>
              </Button>
            </MediaDialog>
          </div>
        </div>
      </div>

      {media && media.data && media.data.length > 0 ? (
        <div className="grid grid-cols-5 gap-4 p-4">
          {media.data?.map((current) => (
            <MediaDialog key={current.id} media={current}>
              <MediaCard media={current} />
            </MediaDialog>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-full space-y-4">
          <div className="p-3 border border-tertiary rounded-lg">
            <ImageIcon className="text-dark-gray size-8" />
          </div>

          <div className="flex flex-col items-center justify-center space-y-1">
            <h2 className="font-medium">No media found</h2>
            <p className="text-sm text-center text-dark-gray">
              Upload one by clicking the <br />
              &quot;Upload media&quot; button above.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
