"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { Form, TextInput } from "@chow/ui";
import { Field } from "@chow/shared";

export default function ContentForm({ fields }: { fields: Array<Field> }) {
  const form = useForm();

  return (
    <Form {...form}>
      <form>
        <div className="grid grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.id}>
              <TextInput form={form} currentField={field} />
            </div>
          ))}
        </div>
      </form>
    </Form>
  );
}
