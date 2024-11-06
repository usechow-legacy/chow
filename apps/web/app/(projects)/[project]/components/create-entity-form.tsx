import { createEntityAction } from "@/actions/entities.actions";
import { Form } from "@/components/ui/form";
import EntityFormContextProvider from "@/contexts/entity-form.context";
import { createEntitySchema } from "@/schemas/entity.schema";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type Props = { children: React.ReactNode; closeDialog: () => void; project: string; type: string };

export default function CreateEntityForm({ children, closeDialog, project, type }: Props) {
  const router = useRouter();

  const { form, handleSubmitWithAction } = useHookFormAction(
    createEntityAction.bind(null, project, type),
    valibotResolver(createEntitySchema),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: {
          logicalName: "",
          physicalName: "",
          description: undefined,
          section: undefined,
        },
      },
      actionProps: {
        onSuccess: ({ data }) => {
          form.reset();
          if (data?.physicalName) {
            closeDialog();
            router.push(`/${project}/models/${data?.physicalName}/content`);
          }
        },
        onError: ({ error }) => {
          toast.error("Failed to create.", {
            description:
              error.serverError?.message || "An error occurred while creating model, please try again later.",
          });
        },
      },
    },
  );

  return (
    <EntityFormContextProvider value={{ form, pending: false }}>
      <Form {...form}>
        <form onSubmit={handleSubmitWithAction}>{children}</form>
      </Form>
    </EntityFormContextProvider>
  );
}
