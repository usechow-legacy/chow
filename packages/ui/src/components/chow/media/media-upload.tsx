import { FormMessage } from "@/components/ui";
import { cn } from "@/lib/utils";
import { IMAGES_TYPES, Media } from "@chow/shared";
import { Copy, FileIcon } from "lucide-react";
import Dropzone from "react-dropzone";
import { Controller, useFormContext } from "react-hook-form";

export default function MediaUpload({
  isUpdate,
  media,
}: {
  isUpdate: boolean;
  media: Media | null;
}) {
  const form = useFormContext();

  if (isUpdate && media) {
    return (
      <section className="ui:w-full ui:aspect-video">
        <div
          className={cn(
            "ui:relative ui:flex ui:items-center ui:justify-center ui:w-full ui:h-full ui:border ui:border-input ui:rounded-md ui:shadow-sm ui:bg-muted",
          )}
        >
          {IMAGES_TYPES.includes(media.mediaTypeId) ? (
            <img
              src={media.url}
              alt={media.name || "Media upload"}
              className="ui:object-contain ui:w-full ui:h-full ui:p-4"
            />
          ) : (
            <FileIcon className="ui:text-muted-foreground" />
          )}
        </div>
      </section>
    );
  }

  return (
    <div className="ui:flex ui:flex-col ui:space-y-1">
      <Controller
        control={form.control}
        name="file"
        render={({ field }) => (
          <Dropzone
            onDrop={(acceptedFiles) => field.onChange(acceptedFiles[0])}
            multiple={false}
          >
            {({ getRootProps, getInputProps }) => (
              <section className="ui:w-full ui:aspect-video">
                <div
                  {...getRootProps()}
                  className={cn(
                    "ui:relative ui:flex ui:items-center ui:justify-center ui:w-full ui:h-full ui:border ui:border-input ui:rounded-md ui:cursor-pointer ui:bg-transparent ui:text-base ui:shadow-sm ui:transition-colors ui:file:border-0 ui:file:bg-transparent ui:file:text-sm ui:file:font-medium ui:file:text-foreground ui:placeholder:text-muted-foreground ui:disabled:cursor-not-allowed ui:disabled:opacity-50 ui:md:text-sm",
                    "ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:focus-visible:ring-[3px]",
                    field.value && "ui:bg-muted",
                  )}
                >
                  <input {...getInputProps()} />

                  {field.value ? (
                    <img
                      src={URL.createObjectURL(field.value)}
                      alt="Project Logo"
                      className="ui:object-contain ui:w-full ui:h-full ui:p-4"
                    />
                  ) : (
                    <div className="ui:flex ui:flex-col ui:items-center ui:justify-center ui:space-y-3 ui:text-center">
                      <div className="ui:p-3 ui:border ui:border-tertiary ui:rounded-md ui:w-min">
                        <Copy className="ui:text-dark-gray ui:size-6" />
                      </div>

                      <div className="ui:flex ui:flex-col ui:space-y-1">
                        <h2 className="ui:text-xs ui:font-medium">
                          Choose a file or drag & drop it here
                        </h2>
                        <p className="ui:text-xs ui:text-dark-gray">
                          50 MB max file size
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}
          </Dropzone>
        )}
      />

      {!!form.formState.errors.file?.message && (
        <FormMessage>
          {form.formState.errors.file.message as string}
        </FormMessage>
      )}
    </div>
  );
}
