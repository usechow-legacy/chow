"use client";

import { CaseSensitive, LoaderCircle } from "lucide-react";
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
import { CreateFieldInput, getValueSlug } from "@repo/shared";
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
                          <SelectValue placeholder="Select a verified email to display" />
                        </SelectTrigger>
                      </FormControl>

                      <SelectContent>
                        <FieldTypesSelectItem id="1" />
                        <FieldTypesSelectItem id="2" />
                        <FieldTypesSelectItem id="3" />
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

            {fieldType && (
              <div className="ui-flex ui-flex-col ui-px-6 ui-gap-4 ui-border-t ui-pt-4">
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <div className="ui-mb-2 ui-flex ui-items-center ui-justify-between ui-gap-1">
                        <FormLabel
                          htmlFor={field.name}
                          className="ui-leading-6"
                        >
                          Placeholder
                        </FormLabel>

                        <span className="ui-text-xs ui-text-muted-foreground">
                          Optional
                        </span>
                      </div>
                      <FormControl>
                        <Input placeholder="Placeholder" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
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

function FieldTypesSelectItem({ id }: { id: string }) {
  return (
    <SelectItem value={id}>
      <div className="ui-inline-flex ui-items-center ui-gap-2">
        <CaseSensitive
          size={16}
          aria-hidden="true"
          className="ui-shrink-0 ui-text-muted-foreground/80"
        />
        <span className="ui-truncate">Option {id}</span>
      </div>
    </SelectItem>
  );
}
