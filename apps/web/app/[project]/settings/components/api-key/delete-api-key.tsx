"use client";

import React from "react";

export default function DeleteApiKey() {
  return <div>DeleteApiKey</div>;
}

// import { deleteApiKey } from "@/actions/settings.actions";
// import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
// import { useAction } from "next-safe-action/hooks";
// import { toast } from "sonner";
//
// type Props = {
//   project: string;
//   id: number;
// };
//
// export default function DeleteApiKey({ project, id }: Props) {
//   const { execute } = useAction(deleteApiKey.bind(null, project, id), {
//     onSuccess: () => {
//       toast.info("Deleted", { description: "API Key deleted successfully." });
//     },
//     onError: () => {
//       toast.error("Error occured", {
//         description: "An error occured while deleting API Key, please try again later.",
//       });
//     },
//   });
//
//   return (
//     <DropdownMenuItem className="focus:bg-error/5 focus:text-error" onClick={() => execute()}>
//       Delete
//     </DropdownMenuItem>
//   );
// }
