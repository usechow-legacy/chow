"use client";

import { updateField } from "@/actions/fields.actions";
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
import { Field } from "@/lib/entities/field.entity";
import { fieldData, FieldType } from "@/lib/enums/field-type.enum";
import { getValueSlug } from "@/lib/utils";
import { updateFieldSchema } from "@/schemas/field.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { Pencil1Icon, TrashIcon } from "@radix-ui/react-icons";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import AdvancedFields from "./advanced-fields";
import DeleteFieldAlert from "./delete-field-alert";

export default function UpdateFieldDialog({ children, field }: { children: React.ReactNode; field: Field }) {
  return null;
  // const params = useParams<{ project: string; model: string }>();
  // const [open, setOpen] = useState(false);
  //
  // const {
  //   form,
  //   handleSubmitWithAction,
  //   resetFormAndAction,
  //   action: { isExecuting },
  // } = useHookFormAction(
  //   updateField.bind(null, params.project, params.model, field.physicalName),
  //   valibotResolver(updateFieldSchema),
  //   {
  //     formProps: {
  //       mode: "onSubmit",
  //       defaultValues: {
  //         logicalName: field?.logicalName || "",
  //         physicalName: field?.physicalName || "",
  //         description: field?.description || "",
  //         placeholder: field?.placeholder || "",
  //         isDecimal: field?.type === FieldType.DECIMAL_NUMBER,
  //         isMultiple: field?.multipleValues || false,
  //         destinationModel: field?.relation?.destinationModel || "",
  //         displayField: field?.relation?.displayField || "",
  //         relationType: field?.relation?.relationType || undefined,
  //         sourceField: field?.sourceField,
  //       },
  //     },
  //     actionProps: {
  //       onSuccess: () => {
  //         toast("Updated!", { description: "Field updated successfully." });
  //       },
  //       onError: (data) => {
  //         if (!data.error.validationErrors && data.error.serverError) {
  //           toast("Error occured", {
  //             description: "An error occurred while updating the field. Please try again later.",
  //           });
  //         }
  //       },
  //     },
  //   },
  // );
  //
  // return (
  //   <Dialog
  //     open={open}
  //     onOpenChange={(value) => {
  //       setOpen(value);
  //       resetFormAndAction();
  //     }}
  //   >
  //     <DialogTrigger className="text-start">{children}</DialogTrigger>
  //     <DialogContent>
  //       <Form {...form}>
  //         <form onSubmit={handleSubmitWithAction}>
  //           <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-tertiary">
  //             <div className="flex items-center justify-center border border-tertiary rounded-md shadow-sm size-9">
  //               {fieldData[field.type === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : field.type].getIcon("size-5")}
  //             </div>
  //
  //             <div className="space-y-1">
  //               <DialogTitle>{`Update ${field.logicalName} field`}</DialogTitle>
  //               <DialogDescription>Fill the form to update the field</DialogDescription>
  //             </div>
  //           </DialogHeader>
  //
  //           <div className="p-4 space-y-4">
  //             <FormField
  //               control={form.control}
  //               name="logicalName"
  //               render={({ field }) => (
  //                 <FormItem>
  //                   <FormLabel>Name</FormLabel>
  //                   <FormControl>
  //                     <Input placeholder="Name" className="w-full" {...field} />
  //                   </FormControl>
  //                   <FormMessage />
  //                 </FormItem>
  //               )}
  //             />
  //
  //             <FormField
  //               control={form.control}
  //               name="physicalName"
  //               render={({ field }) => (
  //                 <FormItem>
  //                   <FormLabel>Identifier</FormLabel>
  //                   <FormControl>
  //                     <Input
  //                       placeholder="Identifier"
  //                       className="w-full"
  //                       {...field}
  //                       onChange={(event) => field.onChange(getValueSlug(event.target.value))}
  //                     />
  //                   </FormControl>
  //                   <FormDescription> Must be unique and cannot be changed</FormDescription>
  //                   <FormMessage />
  //                 </FormItem>
  //               )}
  //             />
  //
  //             <FormField
  //               control={form.control}
  //               name="description"
  //               render={({ field }) => (
  //                 <FormItem>
  //                   <FormLabel>Description</FormLabel>
  //                   <FormControl>
  //                     <Textarea placeholder="Description" className="w-full resize-none" {...field} />
  //                   </FormControl>
  //                   <FormMessage />
  //                 </FormItem>
  //               )}
  //             />
  //
  //             <FormMessage>{form.formState.errors.root?.message}</FormMessage>
  //
  //             <AdvancedFields form={form} field={field.type} isUpdate />
  //           </div>
  //
  //           <DialogFooter className="p-4 border-t border-t-tertiary">
  //             <DeleteFieldAlert field={field.physicalName} />
  //
  //             <Button type="submit" disabled={isExecuting}>
  //               {isExecuting ? <Spinner /> : <span>Update</span>}
  //             </Button>
  //           </DialogFooter>
  //         </form>
  //       </Form>
  //     </DialogContent>
  //   </Dialog>
  // );
}
