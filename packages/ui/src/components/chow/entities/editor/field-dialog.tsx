"use client";

import {
  ArrowRightLeft,
  Calendar,
  CaseSensitive,
  Hash,
  Image,
  KeyRound,
  LetterText,
  LoaderCircle,
  Lock,
  LucideProps,
  Mail,
  ToggleRight,
} from "lucide-react";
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
import { UseFormReturn } from "react-hook-form";
import { CreateFieldInput, FieldType, getValueSlug } from "@repo/shared";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const fieldsData = [
  {
    id: FieldType.TEXT,
    label: "Text",
    description: "Single-line text field.",
    icon: CaseSensitive,
  },
  {
    id: FieldType.RICH_TEXT,
    label: "Rich Text",
    description: "WYSIWYG editor for rich text.",
    icon: LetterText,
  },
  {
    id: FieldType.EMAIL,
    label: "Email",
    description: "Email field with validation.",
    icon: Mail,
  },
  {
    id: FieldType.HIDDEN_TEXT,
    label: "Hidden Text",
    description: "Hidden text field.",
    icon: Lock,
  },
  {
    id: FieldType.NUMBER,
    label: "Number",
    description: "Number field.",
    icon: Hash,
  },
  {
    id: FieldType.DATE,
    label: "Date",
    description: "Formatted date field.",
    icon: Calendar,
  },
  {
    id: FieldType.MEDIA,
    label: "Media",
    description: "File upload field.",
    icon: Image,
  },
  {
    id: FieldType.RELATION,
    label: "Relation",
    description: "Relation across models.",
    icon: ArrowRightLeft,
  },
  {
    id: FieldType.BOOLEAN,
    label: "Boolean",
    description: "True/False values.",
    icon: ToggleRight,
  },
  {
    id: FieldType.UUID,
    label: "UUID",
    description: "IDs and slugs.",
    icon: KeyRound,
  },
];

export function FieldDialog({
  children,
  ...props
}: React.ComponentProps<typeof Dialog>) {
  return <Dialog {...props}>{children}</Dialog>;
}

type FieldDialogContentProps = {
  children: React.ReactNode;
  form: UseFormReturn<CreateFieldInput, any, undefined>;
  onSubmit: (
    e?: React.BaseSyntheticEvent<object, any, any> | undefined,
  ) => Promise<void>;
  isPending?: boolean;
};

export function FieldDialogContent({
  children,
  form,
  onSubmit,
  isPending = false,
}: FieldDialogContentProps) {
  const fieldType = form.watch("fieldType");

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

        <Form {...form}>
          <form onSubmit={onSubmit} className="ui-flex ui-flex-col ui-gap-4">
            <div className="ui-flex ui-flex-col ui-gap-4 ui-px-6 ui-pb-2">
              <div className="ui-inline-flex ui-gap-4">
                <FormField
                  control={form.control}
                  name="logicalName"
                  render={({ field }) => (
                    <FormItem className="ui-w-full">
                      <FormLabel htmlFor={field.name}>Name</FormLabel>

                      <FormControl>
                        <Input placeholder="Article" {...field} />
                      </FormControl>
                      <FormDescription>
                        Display name of this entity.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="physicalName"
                  render={({ field }) => (
                    <FormItem className="ui-w-full">
                      <FormLabel>Identifier</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="articles"
                          {...field}
                          onChange={(event) =>
                            field.onChange(getValueSlug(event.target.value))
                          }
                        />
                      </FormControl>
                      <FormDescription>
                        Identifier cannot be changed.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="fieldType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Field type</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select the field type" />
                        </SelectTrigger>
                      </FormControl>

                      <SelectContent>
                        {fieldsData.map((currentFieldType) => (
                          <FieldTypesSelectItem
                            key={currentFieldType.id}
                            item={currentFieldType}
                          />
                        ))}
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Select the type of the field.
                    </FormDescription>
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
                      <FormLabel htmlFor={field.name}>Description</FormLabel>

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

            {fieldType && (
              <div className="ui-flex ui-flex-col ui-px-6 ui-gap-4 ui-border-t ui-pt-4">
                <FormField
                  control={form.control}
                  name="placeholder"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor={field.name}>Placeholder</FormLabel>

                      <FormControl>
                        <Input placeholder="Article" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="required"
                  render={({ field }) => (
                    <div className="ui-relative ui-flex ui-w-full ui-items-start ui-gap-2 ui-rounded-lg ui-border ui-border-input ui-p-4 ui-shadow-sm ui-shadow-black/5 has-[[data-state=checked]]:ui-border-ring">
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="ui-order-1 ui-h-4 ui-w-6 after:ui-absolute after:ui-inset-0 [&_span]:ui-size-3 [&_span]:data-[state=checked]:ui-translate-x-2 rtl:[&_span]:data-[state=checked]:-ui-translate-x-2"
                      />
                      <div className="ui-grid ui-grow ui-gap-2">
                        <FormLabel>Required</FormLabel>
                        <FormDescription>
                          An entity cannot be created without a required field.
                        </FormDescription>
                      </div>
                    </div>
                  )}
                />
              </div>
            )}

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
        </Form>
      </DialogContent>
    </div>
  );
}

type FieldTypesSelectItemProps = {
  item: {
    id: number;
    label: string;
    description: string;
    icon: React.ForwardRefExoticComponent<
      Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
    >;
  };
};

function FieldTypesSelectItem({ item }: FieldTypesSelectItemProps) {
  const Icon = item.icon;

  return (
    <SelectItem value={String(item.id)}>
      <div className="ui-inline-flex ui-items-center ui-gap-2">
        <Icon
          aria-hidden="true"
          className="ui-shrink-0 ui-text-muted-foreground/80 ui-size-4"
        />
        <span className="ui-truncate">{item.label}</span>
      </div>
    </SelectItem>
  );
}
