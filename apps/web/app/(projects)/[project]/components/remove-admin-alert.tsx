import { removeAdmin } from "@/actions/projects.actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Spinner from "@/components/ui/spinner";
import { Admin } from "@/lib/entities/admin.entity";
import { useAction } from "next-safe-action/hooks";
import { useParams } from "next/navigation";
import { toast } from "sonner";

type Props = {
  children: React.ReactNode;
  admin: Admin;
  removeAdminUI: (adminId: number) => void;
  isLoggedAdmin: boolean;
};

export default function RemoveAdminAlert({ children, admin, removeAdminUI, isLoggedAdmin }: Props) {
  const params = useParams<{ project: string }>();

  const { execute, isExecuting } = useAction(async () => {
    const response = await removeAdmin(params.project, admin.id);

    if (!response.success) {
      toast.error("Error!", { description: "The admin could not be removed from this project." });
      return;
    }

    toast.success("Removed!", { description: "The admin has been successfully removed from this project." });

    removeAdminUI(admin.id);

    return response;
  });

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isLoggedAdmin ? (
              <>Leave </>
            ) : (
              <>
                Remove {admin.firstname} {admin.lastname} from{" "}
              </>
            )}
            this project?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently remove{" "}
            <span className="font-medium text-gray">
              {admin.firstname} {admin.lastname}
            </span>{" "}
            from this project.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Back</AlertDialogCancel>
          <AlertDialogAction type="button" disabled={isExecuting} onClick={() => execute({})}>
            {isExecuting ? <Spinner /> : <span>Confirm</span>}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
