"use client";

import React from "react";
import { Button, ButtonWithLoader, ErrorSonner, Form, SuccessSonner, toast } from "@chow/ui";
import { Field, getContentValidator } from "@chow/shared";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { createContentAction } from "@/actions/content.actions";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useParams, useRouter } from "next/navigation";
import ContentFormInput from "./content-form-input";

export default function CreateContent({ fields }: { fields: Array<Field> }) {
  const router = useRouter();
  const { project, entity } = useParams<{ project: string; entity: string }>();
  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
  } = useHookFormAction(createContentAction.bind(null, project, entity), valibotResolver(getContentValidator(fields)), {
    formProps: {
      mode: "onSubmit",
      defaultValues: fields.reduce((acc, field) => ({ ...acc, [field.physicalName]: "" }), {}),
    },
    actionProps: {
      onSuccess: ({ data }) => {
        toast.custom((t) => <SuccessSonner t={t} message={"Entity created successfully!"} />);
        if (data) {
          return router.push(`/${project}/models/${entity}/content/${data.id}`);
        }

        return router.push(`/${project}/models/${entity}`);
      },
      onError: (data) => {
        toast.custom((t) => (
          <ErrorSonner t={t} message={data.error.serverError?.message || "An error occured, try again later."} />
        ));
      },
    },
  });

  return (
    <Form {...(form as any)}>
      <form onSubmit={handleSubmitWithAction} className="flex flex-col h-full">
        <div className="grid grid-cols-2 gap-4 flex-1 w-2/3 mx-auto grid-flow-row auto-rows-min">
          {fields.map((field) => (
            <ContentFormInput key={field.id} field={field} />
          ))}
        </div>

        <div className="border-border border-t">
          <div className="py-2 w-2/3 mx-auto">
            <div className="w-full inline-flex items-center justify-end gap-2">
              <Button size="sm" variant="ghost" type="button" onClick={() => router.back()}>
                Cancel
              </Button>

              <ButtonWithLoader size="sm" type="submit" isPending={isExecuting}>
                Save
              </ButtonWithLoader>
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
}
