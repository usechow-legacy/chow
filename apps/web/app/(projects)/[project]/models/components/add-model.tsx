"use client";

import { addModel } from "@/actions/models.actions";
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
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Section } from "@/lib/entities/section.entity";
import { getValueSlug } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon, StackIcon } from "@radix-ui/react-icons";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

// TODO: reimpostare il componente per la creazione delle sections
// import SectionSelect from "../[model]/components/section-select";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const formSchema = z.object({
  logicalName: z
    .string({ message: "Name must be a valid string." })
    .min(2, "Name must be at least 2 characters long.")
    .max(50, "Name must be at most 50 characters long."),
  physicalName: z
    .string({ message: "Identifier must be a valid string." })
    .min(2, "Identifier must be at least 2 characters long.")
    .max(50, "Identifier must be at most 50 characters long."),
  section: z.number({ message: "Select a valid section" }),
  description: z
    .string({
      message: "Description must be a valid string.",
    })
    .max(255, "Description must be at most 255 characters long."),
});

export default function AddModel({ children, sections }: { children: React.ReactNode; sections: Array<Section> }) {
  const params = useParams<{ project: string }>();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logicalName: "",
      physicalName: "",
      section: 0,
      description: "",
    },
  });

  const logicalName = form.watch("logicalName");

  useEffect(() => {
    form.setValue("physicalName", getValueSlug(logicalName));
  }, [form, logicalName]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending(true);
    const response = await addModel({
      project: params.project,
      logicalName: values.logicalName,
      physicalName: values.physicalName,
      section: values.section,
      description: values.description,
    });

    if (!response.success && response.errors && Array.isArray(response.errors)) {
      response.errors.forEach((error) => {
        form.setError(error.field, {
          message: error.message,
        });
      });
    }

    if (response.success) {
      setOpen(false);
      form.reset();
      if (response.data?.physicalName) {
        router.push(`/${params.project}/models/${response.data?.physicalName}/content`);
      }
    }

    setPending(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        form.reset();
      }}
    >
      <DialogTrigger>{children}</DialogTrigger>

      <DialogContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-tertiary">
              <div className="flex items-center justify-center border border-tertiary rounded-md shadow-sm size-10">
                <StackIcon className="size-5" />
              </div>

              <div className="flex flex-col space-y-2">
                <DialogTitle>Add new model</DialogTitle>
                <DialogDescription>Create a new model and start adding new data</DialogDescription>
              </div>
            </DialogHeader>

            <div className="p-4 space-y-4">
              <FormField
                control={form.control}
                name="logicalName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Name" className="w-full" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="physicalName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Identifier</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Identifier"
                        className="w-full"
                        {...field}
                        onChange={(event) => field.onChange(getValueSlug(event.target.value))}
                      />
                    </FormControl>
                    <FormDescription className="pt-1 text-xs text-dark-gray">
                      Must be unique and cannot be changed
                    </FormDescription>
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
                    <Select onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="No section" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {sections.map((section) => (
                          <SelectItem key={section.id} value={section.id.toString()}>
                            {section.logicalName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Description" className="w-full resize-none" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormMessage>{form.formState.errors.root?.message}</FormMessage>
            </div>

            <DialogFooter className="py-2 px-4 border-t border-t-tertiary">
              <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
              </DialogClose>

              <Button type="submit" className="space-x-1" disabled={pending}>
                {pending ? <Spinner /> : <CheckIcon />}
                <span>Add Model</span>
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
