import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type FieldsDialogProps = {};

export function FieldsDialog({
  children,
  ...props
}: FieldsDialogProps & React.ComponentProps<typeof Dialog>) {
  return <Dialog {...props}>{children}</Dialog>;
}

type FieldsDialogContentProps = {
  children: React.ReactNode;
};

export function FieldsDialogContent({ children }: FieldsDialogContentProps) {
  return (
    <div>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="!ui-p-0">
        <DialogHeader className="ui-px-6 ui-pt-4">
          <DialogTitle>Create Field</DialogTitle>
          <DialogDescription>
            Create a new field and start adding new data.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </div>
  );
}
