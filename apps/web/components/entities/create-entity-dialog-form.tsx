"use client";

import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { CreateEntityInput, createEntitySchema } from "@repo/shared";
import { CreateEntityDialog } from "@repo/ui";

type Props = {
  children: React.ReactNode;
};

export default function CreateEntityDialogForm({ children }: Props) {
  const form = useForm<CreateEntityInput>({
    resolver: valibotResolver(createEntitySchema),
    defaultValues: {
      logicalName: "",
      physicalName: "",
      description: undefined,
      section: undefined,
    },
  });

  function onSubmit(values: CreateEntityInput) {
    console.log(values);
  }

  return (
    <CreateEntityDialog form={form} onSubmit={onSubmit}>
      {children}
    </CreateEntityDialog>
  );
}
