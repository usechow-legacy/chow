import { LoaderCircle } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function FieldDialog({
  children,
  ...props
}: React.ComponentProps<typeof Dialog>) {
  return <Dialog {...props}>{children}</Dialog>;
}

type FieldDialogContentProps = {
  children: React.ReactNode;
  isPending?: boolean;
};

export function FieldDialogContent({
  children,
  isPending = false,
}: FieldDialogContentProps) {
  return (
    <div>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="!ui-p-0">
        <DialogHeader className="ui-px-6 ui-pt-4">
          <DialogTitle>Create field</DialogTitle>
          <DialogDescription>
            Create a new field and start adding new data.
          </DialogDescription>
        </DialogHeader>

        <form className="ui-flex ui-flex-col ui-gap-4">
          <div className="ui-flex ui-flex-col ui-gap-4 ui-px-6 ui-pb-2">
            <div className="ui-inline-flex ui-gap-4">
              <div className="ui-grid ui-w-full ui-max-w-sm ui-items-center ui-gap-1.5">
                <Label>Name</Label>
                <Input placeholder="Title" />
              </div>

              <div className="ui-grid ui-w-full ui-max-w-sm ui-items-center ui-gap-1.5">
                <Label>Identifier</Label>
                <Input placeholder="title" />
              </div>
            </div>

            <div className="ui-grid ui-w-full ui-max-w-sm ui-items-center ui-gap-1.5">
              <div className="ui-mb-2 ui-flex ui-items-center ui-justify-between ui-gap-1">
                <Label className="ui-leading-6">Description</Label>

                <span className="ui-text-xs ui-text-muted-foreground">
                  Optional
                </span>
              </div>
              <Textarea placeholder="Description" className="ui-resize-none" />
            </div>

            <div className="ui-grid ui-w-full ui-max-w-sm ui-items-center ui-gap-1.5">
              <div className="ui-mb-2 ui-flex ui-items-center ui-justify-between ui-gap-1">
                <Label className="ui-leading-6">Description</Label>

                <span className="ui-text-xs ui-text-muted-foreground">
                  Optional
                </span>
              </div>
              <Input placeholder="Placeholder" />
            </div>
          </div>

          <DialogFooter className="ui-border-t ui-border-border ui-py-4 ui-px-6 ui-inline-flex ui-items-center ui-gap-2">
            <DialogClose asChild>
              <Button variant="ghost" type="reset">
                Cancel
              </Button>
            </DialogClose>

            <Button type="submit" disabled={isPending}>
              {isPending ? (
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
          </DialogFooter>
        </form>
      </DialogContent>
    </div>
  );
}
