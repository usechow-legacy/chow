"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  children: React.ReactNode;
  form: UseFormReturn<
    {
      logicalName: string;
      physicalName: string;
      description: string;
      section: string;
    },
    any,
    undefined
  >;

  onSubmit: (values: unknown) => void;
};

export function CreateEntityDialog({ children, form, onSubmit }: Props) {
  return (
    <Dialog>
      <DialogTrigger>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create entity</DialogTitle>
          <DialogDescription>
            Create a new entity and start adding new data.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="ui-flex ui-flex-col ui-gap-4"
          >
            <div className="ui-inline-flex ui-gap-4">
              <FormField
                control={form.control}
                name="logicalName"
                render={({ field }) => (
                  <FormItem className="ui-w-full">
                    <FormLabel>Name</FormLabel>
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
                      <Input placeholder="articles" {...field} />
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

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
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

            <FormField
              control={form.control}
              name="section"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Section</FormLabel>
                  <FormControl>
                    <Input placeholder="Section" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="inline-flex items-center gap-2">
              <Button size="sm" variant="ghost" type="reset">
                Cancel
              </Button>

              <Button size="sm" type="submit">
                Save
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
