"use client";

import { getMedia } from "@/lib/services/media.service";
import { Field, FieldType, Media } from "@chow/shared";
import {
  BooleanInput,
  Button,
  DateInput,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  HiddenInput,
  MediaCard,
  RichTextInput,
  ScrollArea,
  TextInput,
  useFormContext,
} from "@chow/ui";
import { LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";

type Props = {
  field: Field;
};

export default function ContentFormInput({ field }: Props) {
  const form = useFormContext();

  switch (field.type) {
    case FieldType.TEXT:
      return <TextInput currentField={field} />;

    case FieldType.RICH_TEXT:
      return (
        <div className="col-span-2">
          <RichTextInput currentField={field} />
        </div>
      );

    case FieldType.EMAIL:
      return <TextInput currentField={field} />;

    case FieldType.HIDDEN_TEXT:
      return <HiddenInput currentField={field} />;

    case FieldType.BOOLEAN:
      return <BooleanInput currentField={field} />;

    case FieldType.DATE:
      return <DateInput currentField={field} />;

    case FieldType.NUMBER:
    case FieldType.RELATION:
    case FieldType.DECIMAL_NUMBER:
    case FieldType.UUID:
      return <TextInput currentField={field} />;

    case FieldType.MEDIA: {
      const currentField = field;
      const [isLoading, setLoading] = useState(false);
      const [files, setFiles] = useState<Array<Media>>([]);

      useEffect(() => {
        const fetchFiles = async () => {
          setLoading(true);
          const data = await getMedia({ project: "acme_project" });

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
            <FormItem className="flex flex-col">
              <FormLabel>{currentField.logicalName}</FormLabel>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Select</Button>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{currentField.logicalName}</DialogTitle>

                    <DialogDescription>Select files for {currentField.logicalName.toLowerCase()}.</DialogDescription>
                  </DialogHeader>

                  <div className="h-80">
                    {isLoading ? (
                      <div className="w-full h-full flex items-center justify-center">
                        <LoaderCircle className="ui-animate-spin" size={16} strokeWidth={2} aria-hidden="true" />
                      </div>
                    ) : (
                      <ScrollArea className="h-80">
                        <div className="grid grid-cols-2 h-80 gap-4">
                          {files.map((file) => (
                            <div key={file.id}>
                              <MediaCard media={file} />
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    )}
                  </div>

                  <div className="w-full inline-flex items-center justify-end gap-2">
                    <DialogClose asChild>
                      <Button size="sm" variant="ghost">
                        Cancel
                      </Button>
                    </DialogClose>

                    <FormControl>
                      <Button size="sm">Save</Button>
                    </FormControl>
                  </div>
                </DialogContent>
              </Dialog>

              <FormDescription>This is your public display name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    default:
      throw new Error(`Field type ${field.type} is not supported.`);
  }
}
