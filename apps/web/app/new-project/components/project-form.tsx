"use client";

import { addProject } from "@/actions/projects.actions";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/spinner";
import { regex } from "@/lib/constants";
import { getValueSlug } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { RocketIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import { useEffect, useState } from "react";
import Dropzone from "react-dropzone";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  name: z
    .string()
    .min(3, {
      message: "The name must contain at least 3 characters.",
    })
    .max(50, {
      message: "the name must contain at most 50 characters.",
    })
    .refine((value) => regex.alphanumeric.test(value), {
      message: "The name can contain only alphanumeric characters.",
    }),
  identifier: z
    .string()
    .min(3, {
      message: "The name must contain at least 3 characters.",
    })
    .max(50, {
      message: "The name must contain at most 50 characters.",
    })
    .refine((value) => regex.slug.test(value), {
      message: "The name can contain only alphanumeric characters.",
    }),
});

export default function ProjectForm() {
  const [logo, setLogo] = useState<{ file: File | undefined; preview: string }>({ file: undefined, preview: "" });
  const [pending, setPending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      identifier: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setPending(true);
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("identifier", values.identifier);
    if (logo.file) {
      formData.append("logo", logo.file);
    }

    const response = await addProject(formData);

    if (!!response && !response.success && Array.isArray(response.errors)) {
      response.errors.forEach((error) => {
        form.setError(error.field, {
          message: error.message,
        });
      });
    }

    setPending(false);
  }

  const name = form.watch("name");

  useEffect(() => {
    form.setValue("identifier", getValueSlug(name));
  }, [form, name]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex flex-col items-center space-y-3">
          <Dropzone
            onDrop={(acceptedFiles) =>
              setLogo({ file: acceptedFiles[0], preview: URL.createObjectURL(acceptedFiles[0]) })
            }
            multiple={false}
            accept={{
              "image/*": [],
            }}
          >
            {({ getRootProps, getInputProps }) => (
              <section>
                <div
                  {...getRootProps()}
                  className="relative flex items-center justify-center transition-colors rounded-lg cursor-pointer bg-secondary size-20 hover:bg-tertiary"
                >
                  <input {...getInputProps()} />

                  {logo.preview ? (
                    <Image src={logo.preview} alt="Project Logo" className="object-contain w-full h-full p-2" fill />
                  ) : (
                    <span className="font-semibold text-dark-gray capitalize">{name.charAt(0) || "A"}</span>
                  )}
                </div>
              </section>
            )}
          </Dropzone>
          {logo.preview ? (
            <p
              className="text-xs text-dark-gray underline cursor-pointer hover:text-white"
              onClick={() => setLogo({ file: undefined, preview: "" })}
            >
              Remove Logo
            </p>
          ) : (
            <p className="text-xs text-dark-gray">Upload your logo</p>
          )}
        </div>

        <div className="flex flex-col space-y-2 w-80">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="ACME Project" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="identifier"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Identifier</FormLabel>
                <FormControl>
                  <Input
                    placeholder="acme_project"
                    {...field}
                    onChange={(event) => field.onChange(getValueSlug(event.target.value))}
                  />
                </FormControl>
                <FormMessage>{form.formState.errors.root?.message}</FormMessage>
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" disabled={pending} className="w-full">
          {pending ? <Spinner /> : <span>Create Project</span>}
        </Button>
      </form>
    </Form>
  );
}
