import React from "react";

export default function IntitesDialog() {
  return <div>IntitesDialog</div>;
}

// import { inviteAdmin } from "@/actions/invites.actions";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import Spinner from "@/components/ui/spinner";
// import { Admin } from "@/lib/entities/admin.entity";
// import { inviteAdminSchema } from "@/schemas/invites.schemas";
// import { valibotResolver } from "@hookform/resolvers/valibot";
// import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
// import { PaperPlaneIcon } from "@radix-ui/react-icons";
// import { toast } from "sonner";
// import AdminActionsDropdown from "./admin-actions-dropdown";
//
// export function InvitesDialog({
//   children,
//   admins,
//   projectPhysicalName,
// }: {
//   children: React.ReactNode;
//   admins: Array<Admin>;
//   projectPhysicalName: string;
// }) {
//   const {
//     form,
//     handleSubmitWithAction,
//     action: { isExecuting },
//   } = useHookFormAction(inviteAdmin.bind(null, projectPhysicalName), valibotResolver(inviteAdminSchema), {
//     formProps: {
//       mode: "onSubmit",
//       defaultValues: {
//         email: "",
//       },
//     },
//     actionProps: {
//       onSuccess: () => {
//         toast("Invited!", { description: "User invited successfully." });
//       },
//       onError: (data) => {
//         if (!data.error.validationErrors && data.error.serverError) {
//           toast("Error occurred", { description: "An error occured while inviting the user. Please try again later." });
//         }
//       },
//     },
//   });
//
//   return (
//     <Dialog>
//       <DialogTrigger asChild>{children}</DialogTrigger>
//
//       <DialogContent className="p-4 space-y-4">
//         <DialogHeader>
//           <DialogTitle>Your team</DialogTitle>
//           <DialogDescription>Invite your colleagues to join this project.</DialogDescription>
//         </DialogHeader>
//
//         <Form {...form}>
//           <form onSubmit={handleSubmitWithAction}>
//             <FormField
//               control={form.control}
//               name="email"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Email</FormLabel>
//                   <div className="relative">
//                     <FormControl>
//                       <Input className="w-full" placeholder="john@usechow.com" disabled={isExecuting} {...field} />
//                     </FormControl>
//
//                     <Button
//                       type="submit"
//                       disabled={isExecuting}
//                       size="icon"
//                       className="absolute top-0 right-0 size-9 bg-tertiary"
//                     >
//                       {isExecuting ? <Spinner /> : <PaperPlaneIcon />}
//                     </Button>
//                   </div>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//
//             <FormMessage>{form.formState.errors.root?.message}</FormMessage>
//           </form>
//         </Form>
//
//         <div className="space-y-2 pt-2">
//           <span className="text-sm">Members</span>
//
//           <div className="flex flex-col space-y-4">
//             {admins.map((admin, key) => (
//               <div key={key} className="flex flex-row items-center justify-between">
//                 <div className="flex flex-row items-center space-x-3">
//                   <Avatar className="size-9">
//                     <AvatarImage src="" />
//                     <AvatarFallback>{`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`}</AvatarFallback>
//                   </Avatar>
//
//                   <div className="flex flex-col">
//                     <span className="text-sm">{`${admin.firstname} ${admin.lastname}`}</span>
//                     <span className="text-xs text-dark-gray">{admin.email}</span>
//                   </div>
//                 </div>
//                 <div className="flex flex-row items-center space-x-2">
//                   <Badge>Admin</Badge>
//
//                   <AdminActionsDropdown admin={admin} />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }
