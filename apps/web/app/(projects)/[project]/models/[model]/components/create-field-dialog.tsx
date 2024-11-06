"use client";

import { createField } from "@/actions/fields.actions";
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
import { fieldData, FieldType } from "@/lib/enums/field-type.enum";
import { getValueSlug } from "@/lib/utils";
import { createFieldSchema } from "@/schemas/field.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { CheckIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import AdvancedFields from "./advanced-fields";

export default function CreateFieldDialog({ children, type }: { children: React.ReactNode; type: number }) {
  const params = useParams<{ project: string; model: string }>();
  const [open, setOpen] = useState(false);

  const {
    form,
    handleSubmitWithAction,
    resetFormAndAction,
    action: { isExecuting },
  } = useHookFormAction(
    createField.bind(null, params.project, params.model, type),
    valibotResolver(createFieldSchema),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: {
          logicalName: "",
          physicalName: "",
          description: "",
          placeholder: "",
          isDecimal: type === FieldType.DECIMAL_NUMBER,
          isMultiple: false,
          destinationModel: "",
          displayField: "",
          relationType: undefined,
          sourceField: "",
        },
      },
      actionProps: {
        onSuccess: () => {
          toast("Added!", { description: "Field added successfully." });
        },
        onError: (data) => {
          if (!data.error.validationErrors && data.error.serverError) {
            toast("Error occured", {
              description: "An error occurred while creating the field. Please try again later.",
            });
          }
        },
      },
    },
  );

  const logicalName = form.watch("logicalName");

  useEffect(() => {
    if (logicalName) {
      form.setValue("physicalName", getValueSlug(logicalName));
      form.trigger("physicalName");
    }
  }, [form, logicalName]);

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        resetFormAndAction();
      }}
    >
      <DialogTrigger className="text-start">{children}</DialogTrigger>
      <DialogContent>
        <Form {...form}>
          <form onSubmit={handleSubmitWithAction}>
            <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-tertiary">
              <div className="flex items-center justify-center border border-tertiary rounded-md shadow-sm size-9">
                {fieldData[type === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : type].getIcon("size-5")}
              </div>

              <div className="space-y-1">
                <DialogTitle>{`Add ${fieldData[
                  type === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : type
                ].label.toLowerCase()} field`}</DialogTitle>
                <DialogDescription>Fill the form to add new field in this model</DialogDescription>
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
                    <FormDescription> Must be unique and cannot be changed</FormDescription>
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

              <AdvancedFields form={form} field={type} />
            </div>

            <DialogFooter className="p-4 border-t border-t-tertiary">
              <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
              </DialogClose>

              <Button type="submit" className="space-x-1" disabled={isExecuting}>
                {isExecuting ? <Spinner /> : <CheckIcon />}
                <span>Add Field</span>
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
