"use client";

import React from "react";
import { Button, Form, TextInput } from "@chow/ui";
import { Field, getContentValidator } from "@chow/shared";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { createContentAction } from "@/actions/content.actions";
import { valibotResolver } from "@hookform/resolvers/valibot";

export default function ContentForm({ fields }: { fields: Array<Field> }) {
  const { form, handleSubmitWithAction } = useHookFormAction(
    createContentAction.bind(null, "acme_project", "second_model"),
    valibotResolver(getContentValidator(fields)),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: fields.reduce((acc, field) => ({ ...acc, [field.physicalName]: "" }), {}),
      },
    },
  );

  return (
    <Form {...form}>
      <form onSubmit={handleSubmitWithAction}>
        <div className="grid grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.id}>
              <TextInput control={form.control} currentField={field} />
            </div>
          ))}
        </div>

        <Button type="submit">Save</Button>
      </form>
    </Form>
  );
}
