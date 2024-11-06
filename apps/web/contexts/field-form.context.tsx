"use client";

import { Field } from "@/lib/entities/field.entity";
import { createContext, useContext } from "react";
import { UseFormReturn } from "react-hook-form";

type FieldFormType = Pick<
  Field,
  "logicalName" | "physicalName" | "description" | "placeholder" | "required" | "sourceField" | "multipleValues"
>;

type FieldFormState = {
  form: UseFormReturn<FieldFormType> | null;
  isExecuting: boolean;
  isUpdate?: boolean;
};

const defaultState: FieldFormState = {
  form: null,
  isExecuting: false,
  isUpdate: false,
};

export const FieldFormContext = createContext<FieldFormState>(defaultState);

export default function FieldFormContextProvider({
  children,
  value = defaultState,
}: {
  children: React.ReactNode;
  value?: FieldFormState;
}) {
  return <FieldFormContext.Provider value={value}>{children}</FieldFormContext.Provider>;
}

export const useFieldFormContext = () => useContext(FieldFormContext);
