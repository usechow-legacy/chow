"use client";

import React from "react";

export default function AddApiKey() {
  return <div>AddApiKey</div>;
}

// import { createApiKey } from "@/actions/settings.actions";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import Spinner from "@/components/ui/spinner";
// import { Textarea } from "@/components/ui/textarea";
// import { createApiKeySchema } from "@/schemas/settings.schemas";
// import { valibotResolver } from "@hookform/resolvers/valibot";
// import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
// import { Component1Icon, PlusIcon } from "@radix-ui/react-icons";
// import { useParams } from "next/navigation";
// import { useState } from "react";
// import { toast } from "sonner";
//
// export default function AddApiKey({ children }: { children: React.ReactNode }) {
//   const { project } = useParams<{ project: string }>();
//   const [open, setOpen] = useState(false);
//
//   const {
//     form,
//     handleSubmitWithAction,
//     resetFormAndAction,
//     action: { isExecuting },
//   } = useHookFormAction(createApiKey.bind(null, project), valibotResolver(createApiKeySchema), {
//     formProps: {
//       mode: "onSubmit",
//       defaultValues: {
//         name: "",
//         description: "",
//       },
//     },
//     actionProps: {
//       onSuccess: () => {
//         toast.success("Added!", { description: "The API key has been successfully created." });
//         setOpen(false);
//         resetFormAndAction();
//       },
//       onError: () => {
//         toast.error("Error occured", {
//           description: "An error occurred while creating the API key. Please try again later.",
//         });
//       },
//     },
//   });
//
//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>{children}</DialogTrigger>
//       <DialogContent>
//         <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-tertiary">
//           <div className="flex items-center justify-center border border-tertiary rounded-md shadow-xs size-12">
//             <Component1Icon className="size-5" />
//           </div>
//
//           <div className="space-y-1">
//             <DialogTitle>Add new API Key</DialogTitle>
//             <DialogDescription>Add a new API key to allow access to your project.</DialogDescription>
//           </div>
//         </DialogHeader>
//
//         <Form {...form}>
//           <form onSubmit={handleSubmitWithAction} className="p-4 space-y-4">
//             <FormField
//               control={form.control}
//               name="name"
//               render={({ field }) => (
//                 <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
//                   <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
//                     <FormLabel>Name</FormLabel>
//                     <FormControl>
//                       <Input placeholder="Name" className="w-full" {...field} />
//                     </FormControl>
//                   </div>
//                   <FormMessage className="col-start-2" />
//                 </FormItem>
//               )}
//             />
//
//             <FormField
//               control={form.control}
//               name="description"
//               render={({ field }) => (
//                 <FormItem className="grid grid-cols-[128px_1fr] space-y-1">
//                   <div className="grid grid-cols-[128px_1fr] space-y-0 w-full col-span-2 items-center">
//                     <FormLabel>Description</FormLabel>
//                     <FormControl>
//                       <Textarea placeholder="Description" className="w-full resize-none" {...field} />
//                     </FormControl>
//                   </div>
//                   <FormMessage className="col-start-2" />
//                 </FormItem>
//               )}
//             />
//
//             <DialogFooter>
//               <DialogClose asChild>
//                 <Button variant="destructive">Cancel</Button>
//               </DialogClose>
//               <Button type="submit" disabled={isExecuting}>
//                 {isExecuting ? <Spinner /> : <span>Save</span>}
//               </Button>
//             </DialogFooter>
//           </form>
//         </Form>
//       </DialogContent>
//     </Dialog>
//   );
// }
