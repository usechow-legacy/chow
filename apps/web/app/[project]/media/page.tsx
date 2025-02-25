import { MediaCard } from "@chow/ui";
import { getMedia } from "@/actions/media.actions";
import UploadMediaForm from "@/components/media/upload-media-form";
import UpdateMediaForm from "@/components/media/update-media-form";

export default async function Page(props: { params: Promise<{ project: string }> }) {
  const params = await props.params;
  const response = await getMedia(params.project);

  if (!response.success || !response.data) {
    throw new Error("Error reading media");
  }

  return (
    <main className="w-full">
      <div className="inline-flex w-full items-center justify-between px-4 py-2 border-b border-border">
        <span className="font-semibold">Media</span>

        <UploadMediaForm />
      </div>

      {response.data.length < 1 ? (
        <div className="w-full pt-32 flex items-center justify-center text-muted-foreground text-sm">
          No media found.
        </div>
      ) : (
        <section className="grid grid-cols-5 p-4 gap-4">
          {response.data.map((media) => (
            <UpdateMediaForm key={media.id} media={media}>
              <MediaCard media={media} />
            </UpdateMediaForm>
          ))}
        </section>
      )}
    </main>
  );
}
