"use client";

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
import { UseFormReturn } from "react-hook-form";
import { CreateFieldInput, getValueSlug } from "@repo/shared";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";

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
  const description = form.watch("description");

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
                      <p
                        className="ui-mt-2 ui-text-xs ui-text-muted-foreground"
                        role="region"
                        aria-live="polite"
                      >
                        Display name of this entity.
                      </p>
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
                      <p
                        className="ui-mt-2 ui-text-xs ui-text-muted-foreground"
                        role="region"
                        aria-live="polite"
                      >
                        Must be unique and cannot be changed.
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* TODO: Modificare in field type con select (con icona), dopo la scelta visulizzare le advancedOptions */}
              <FormField
                control={form.control}
                name="placeholder"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor={field.name} className="ui-leading-6">
                      Placeholder
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Placeholder" {...field} />
                    </FormControl>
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

            {description === "aaa" && (
              <div className="ui-flex ui-flex-col ui-px-6 ui-gap-4 ui-border-t ui-pt-4">
                <FormField
                  control={form.control}
                  name="placeholder"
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
