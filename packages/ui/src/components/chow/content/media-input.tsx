import { MediaCard } from "@/components/chow/media";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  ScrollArea,
} from "@/components/ui";
import { Button } from "@/components/ui/button";
import { Field, Media } from "@chow/shared";
import { LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

type MediaInputProps = {
  project: string;
  currentField: Field;
  getMedia: ({ project }: { project: string }) => Promise<Array<Media>>;
};

export function MediaInput({
  project,
  currentField,
  getMedia,
}: MediaInputProps) {
  const form = useFormContext();
  const value = form.watch(currentField.physicalName);

  const [open, setOpen] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [files, setFiles] = useState<Array<Media>>([]);
  const [selected, setSelected] = useState<Array<number>>(
    value ? value.split(",").map((media: string) => parseInt(media)) : [],
  );

  useEffect(() => {
    const fetchFiles = async () => {
      setLoading(true);
      const data = await getMedia({ project });

      setFiles(data);
      setLoading(false);
    };

    fetchFiles();
  }, []);

  return (
    <FormField
      control={form.control}
      name={currentField.physicalName}
      render={({ field }) => (
        <FormItem className="ui:flex ui:flex-col">
          <FormLabel>{currentField.logicalName}</FormLabel>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="ui:font-normal">
                {field.value && field.value.split(",").length > 0
                  ? `${field.value.split(",").length} selected`
                  : "Select"}
              </Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>{currentField.logicalName}</DialogTitle>

                <DialogDescription>
                  Select files for {currentField.logicalName.toLowerCase()}.
                </DialogDescription>
              </DialogHeader>

              <div className="ui:h-80">
                {isLoading ? (
                  <div className="ui:w-full ui:h-full ui:flex ui:items-center ui:justify-center">
                    <LoaderCircle
                      className="ui:animate-spin"
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>
                ) : (
                  <ScrollArea className="ui:h-80">
                    <div className="ui:grid ui:grid-cols-2 ui:h-80 ui:gap-4">
                      {files.map((file) => (
                        <div key={file.id}>
                          <div
                            onClick={() => {
                              if (currentField.multipleValues) {
                                if (selected.includes(file.id)) {
                                  return setSelected((prevState) =>
                                    prevState.filter((id) => id !== file.id),
                                  );
                                }

                                return setSelected((prevState) => [
                                  ...prevState,
                                  file.id,
                                ]);
                              }

                              if (selected.includes(file.id)) {
                                return setSelected([]);
                              }

                              setSelected([file.id]);
                            }}
                          >
                            <MediaCard
                              media={file}
                              active={selected.includes(file.id)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </div>

              <div className="ui:w-full ui:inline-flex ui:items-center ui:justify-end ui:gap-2">
                <DialogClose asChild>
                  <Button size="sm" variant="ghost">
                    Cancel
                  </Button>
                </DialogClose>

                <FormControl>
                  <Button
                    size="sm"
                    onClick={() => {
                      field.onChange(selected.join(","));
                      setOpen(false);
                    }}
                  >
                    Save
                  </Button>
                </FormControl>
              </div>
            </DialogContent>
          </Dialog>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
