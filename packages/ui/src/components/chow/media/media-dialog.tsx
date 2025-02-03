import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import Dropzone from "react-dropzone";
import { Controller, useFormContext } from "react-hook-form";
import { Copy, LoaderCircle } from "lucide-react";

export function MediaDialog({
  children,
  ...props
}: React.ComponentProps<typeof Dialog>) {
  return <Dialog {...props}>{children}</Dialog>;
}

type MediaDialogTriggerProps = {
  children: React.ReactNode;
};

export function MediaDialogTrigger({ children }: MediaDialogTriggerProps) {
  return <DialogTrigger asChild>{children}</DialogTrigger>;
}

type MediaDialogContentProps = {
  children: React.ReactNode;
};

export function MediaDialogContent({ children }: MediaDialogContentProps) {
  return (
    <DialogContent className="!ui-p-0">
      <DialogHeader className="ui-px-6 ui-pt-4">
        <DialogTitle>Upload file</DialogTitle>
        <DialogDescription>
          Select a file from your device and add details below.
        </DialogDescription>
      </DialogHeader>

      {children}
    </DialogContent>
  );
}

type MediaDialogFormProps = {};

export function MediaDialogForm({}: MediaDialogFormProps) {
  const form = useFormContext();

  return (
    <div className="ui-flex ui-flex-col ui-gap-4">
      <div className="ui-flex ui-flex-col ui-gap-4 ui-px-6 ui-pb-2">
        <div className="ui-flex ui-flex-col ui-space-y-1">
          <Controller
            control={form.control}
            name="file"
            render={({ field }) => (
              <Dropzone
                onDrop={(acceptedFiles) => field.onChange(acceptedFiles[0])}
                multiple={false}
              >
                {({ getRootProps, getInputProps }) => (
                  <section className="ui-w-full ui-aspect-video">
                    <div
                      {...getRootProps()}
                      className={cn(
                        "ui-relative ui-flex ui-items-center ui-justify-center ui-w-full ui-h-full ui-border ui-border-input ui-rounded-md ui-cursor-pointer ui-bg-transparent ui-text-base ui-shadow-sm ui-transition-colors file:ui-border-0 file:ui-bg-transparent file:ui-text-sm file:ui-font-medium file:ui-text-foreground placeholder:ui-text-muted-foreground focus-visible:ui-outline-none focus-visible:ui-ring-1 focus-visible:ui-ring-ring disabled:ui-cursor-not-allowed disabled:ui-opacity-50 md:ui-text-sm",
                        field.value && "ui-bg-secondary",
                      )}
                    >
                      <input {...getInputProps()} />

                      {field.value ? (
                        <img
                          src={URL.createObjectURL(field.value)}
                          alt="Project Logo"
                          className="ui-object-contain ui-w-full ui-h-full ui-p-4"
                        />
                      ) : (
                        <div className="ui-flex ui-flex-col ui-items-center ui-justify-center ui-space-y-3 ui-text-center">
                          <div className="ui-p-3 ui-border ui-border-tertiary ui-rounded-md ui-w-min">
                            <Copy className="ui-text-dark-gray ui-size-6" />
                          </div>

                          <div className="ui-flex ui-flex-col ui-space-y-1">
                            <h2 className="ui-text-xs ui-font-medium">
                              Choose a file or drag & drop it here
                            </h2>
                            <p className="ui-text-xs ui-text-dark-gray">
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

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="ui-w-full">
              <FormLabel htmlFor={field.name}>Name</FormLabel>

              <FormControl>
                <Input placeholder="Article" {...field} />
              </FormControl>
              <FormDescription>Display name of this entity.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <div className="ui-mb-2 ui-flex ui-items-center ui-justify-between ui-gap-1">
                <FormLabel htmlFor={field.name} className="ui-leading-6">
                  Description
                </FormLabel>

                <span className="ui-text-xs ui-text-muted-foreground">
                  Optional
                </span>
              </div>
              <FormControl>
                <Textarea
                  placeholder="Description"
                  className="ui-resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <DialogFooter className="ui-border-t ui-border-border ui-py-4 ui-px-6 ui-inline-flex ui-items-center ui-gap-2">
        <DialogClose asChild>
          <Button size="sm" variant="ghost" type="reset">
            Cancel
          </Button>
        </DialogClose>

        <Button size="sm" type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? (
            <div className="ui-relative">
              <div className="ui-absolute ui-top-1/2 ui-left-1/2 ui-transform -ui-translate-x-1/2 -ui-translate-y-1/2">
                <LoaderCircle
                  className="ui-animate-spin"
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
              <span className="ui-opacity-0">Save</span>
            </div>
          ) : (
            "Save"
          )}
        </Button>

        <Button size="sm" type="submit" disabled={form.formState.isSubmitting}>
          Save
        </Button>
      </DialogFooter>
    </div>
  );
}
