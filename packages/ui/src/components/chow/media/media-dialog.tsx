import { type Media } from "@chow/shared";
import {
  ButtonWithLoader,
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
import { useFormContext } from "react-hook-form";
import { LoaderCircle, Trash2Icon } from "lucide-react";
import { createContext, useContext } from "react";
import MediaUpload from "./media-upload";

type MediaDialogContextState = {
  isUpdate: boolean;
  media: Media | null;
};
const mediaDialogContextInitialState: MediaDialogContextState = {
  isUpdate: false,
  media: null,
};

const MediaDialogContext = createContext<MediaDialogContextState>(
  mediaDialogContextInitialState,
);

function useMediaDialogContext() {
  const context = useContext(MediaDialogContext);

  if (context.isUpdate && context.media === null) {
    throw new Error(
      "Invalid media dialog context, make sure to inizialize context correctly",
    );
  }

  return { isUpdate: context.isUpdate, media: context.media };
}

type MediaDialogProps = {
  media?: Media | null;
};

export function MediaDialog({
  children,
  media = null,
  ...props
}: MediaDialogProps & React.ComponentProps<typeof Dialog>) {
  return (
    <MediaDialogContext.Provider value={{ isUpdate: media !== null, media }}>
      <Dialog {...props}>{children}</Dialog>
    </MediaDialogContext.Provider>
  );
}

type MediaDialogTriggerProps = {
  children: React.ReactNode;
};

export function MediaDialogTrigger({
  children,
  asChild,
}: MediaDialogTriggerProps & React.ComponentProps<typeof DialogTrigger>) {
  return <DialogTrigger asChild={asChild}>{children}</DialogTrigger>;
}

type MediaDialogContentProps = {
  children: React.ReactNode;
};

export function MediaDialogContent({ children }: MediaDialogContentProps) {
  return (
    <DialogContent className="ui:p-0!">
      <DialogHeader className="ui:px-6 ui:pt-4">
        <DialogTitle>Upload file</DialogTitle>
        <DialogDescription>
          Select a file from your device and add details below.
        </DialogDescription>
      </DialogHeader>

      {children}
    </DialogContent>
  );
}

export function MediaDialogForm({ isExecuting, execute }: { isExecuting: boolean; execute: () => void }) {
  const form = useFormContext();
  const { isUpdate, media } = useMediaDialogContext();

  return (
    <div className="ui:flex ui:flex-col ui:gap-4">
      <div className="ui:flex ui:flex-col ui:gap-4 ui:px-6 ui:pb-2">
        <MediaUpload isUpdate={isUpdate} media={media} />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="ui:w-full">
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
              <div className="ui:mb-2 ui:flex ui:items-center ui:justify-between ui:gap-1">
                <FormLabel htmlFor={field.name} className="ui:leading-6">
                  Description
                </FormLabel>

                <span className="ui:text-xs ui:text-muted-foreground">
                  Optional
                </span>
              </div>
              <FormControl>
                <Textarea
                  placeholder="Description"
                  className="ui:resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <DialogFooter className="ui:border-t ui:border-border ui:py-4 ui:px-6 ui:inline-flex ui:items-center ui:gap-2">
        {isUpdate && (
          <ButtonWithLoader
          size="sm"
          className="p-auto"
          variant="ghost"
          type="button"
          onClick={() => execute()}
          isPending={isExecuting}
        >
          <Trash2Icon className="h-4 w-4 text-destructive" />
        </ButtonWithLoader>
        )}

        <div className="ui:flex ui:justify-end ui:gap-2 ui:flex-1">
          <DialogClose asChild>
            <Button size="sm" variant="ghost" type="reset">
              Cancel
            </Button>
          </DialogClose>

          <Button size="sm" type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? (
              <div className="ui:relative">
                <div className="ui:absolute ui:top-1/2 ui:left-1/2 ui:transform ui:-translate-x-1/2 ui:-translate-y-1/2">
                  <LoaderCircle
                    className="ui:animate-spin"
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                <span className="ui:opacity-0">
                  {isUpdate ? "Update" : "Upload"}
                </span>
              </div>
            ) : (
              <>{isUpdate ? "Update" : "Upload"}</>
            )}
          </Button>
        </div>
      </DialogFooter>
    </div>
  );
}
