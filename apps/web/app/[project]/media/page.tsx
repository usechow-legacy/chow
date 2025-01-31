import { getMedia } from "@/actions/media.actions";
import { Button } from "@chow/ui";
import { Upload } from "lucide-react";

export default async function Page(props: { params: Promise<{ project: string }> }) {
  const params = await props.params;
  const response = await getMedia(params.project);

  if (!response.success || !response.data) {
    throw new Error("Error reading media");
  }

  return (
    <main className="w-full">
      <div className="inline-flex w-full items-center justify-between px-4 py-2 border-b border-border">
        <span className="ui-font-semibold">Media</span>

        <div>
          <Button size="sm">
            <Upload className="-ms-1 opacity-60" strokeWidth={2} aria-hidden="true" />
            Upload
          </Button>
        </div>
      </div>

      <section className="grid grid-cols-5 p-4">
        {response.data.map((media) => (
          <div key={media.id}>
            <img src={media.url} alt={media.name} />
            <span>{media.name}</span>
          </div>
        ))}
      </section>
    </main>
  );

  // return (
  //   <div className="flex flex-col w-full h-full">
  //     <div className="flex flex-row items-center justify-between p-4 border-b border-b-tertiary">
  //       <div className="flex flex-row items-baseline space-x-1.5">
  //         <h2 className="font-medium cursor-pointer select-none">Your Files</h2>
  //       </div>
  //
  //       <div className="flex flex-row h-full items-center">
  //         <div className="flex flex-row space-x-2 text-dark-gray">
  //           <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal" disabled>
  //             <MixerHorizontalIcon className="size-3.5" /> <span>Filters</span>
  //           </Button>
  //         </div>
  //
  //         <div className="py-1.5 pl-3 pr-6">
  //           <Separator orientation="vertical" />
  //         </div>
  //
  //         <div className="flex flex-row space-x-2">
  //           <MediaDialog>
  //             <Button className="flex flex-row space-x-1.5">
  //               <PlusIcon className="size-3.5" />
  //               <span>Upload media</span>
  //             </Button>
  //           </MediaDialog>
  //         </div>
  //       </div>
  //     </div>
  //
  //     {media && media.data && media.data.length > 0 ? (
  //       <div className="grid grid-cols-5 gap-4 p-4">
  //         {media.data?.map((current) => (
  //           <MediaDialog key={current.id} media={current}>
  //             <MediaCard media={current} />
  //           </MediaDialog>
  //         ))}
  //       </div>
  //     ) : (
  //       <div className="flex flex-col items-center justify-center w-full h-full space-y-4">
  //         <div className="p-3 border border-tertiary rounded-lg">
  //           <ImageIcon className="text-dark-gray size-8" />
  //         </div>
  //
  //         <div className="flex flex-col items-center justify-center space-y-1">
  //           <h2 className="font-medium">No media found</h2>
  //           <p className="text-sm text-center text-dark-gray">
  //             Upload one by clicking the <br />
  //             &quot;Upload media&quot; button above.
  //           </p>
  //         </div>
  //       </div>
  //     )}
  //   </div>
  // );
}
