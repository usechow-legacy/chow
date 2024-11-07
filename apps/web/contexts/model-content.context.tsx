"use client";

import { Entity } from "@/lib/entities/entity.entity";
import { createContext, useContext } from "react";
import { UseFormReturn } from "react-hook-form";

type ContentFormState = {
  form: UseFormReturn<Record<string, string | number>> | null;
  entity: Entity | null;
  content: Record<string, unknown> | null;
  isExecuting?: boolean;
};

const defaultState: ContentFormState = {
  form: null,
  entity: null,
  content: null,
  isExecuting: false,
};

export const ContentFormContext = createContext<ContentFormState>(defaultState);

export default function ContentFormContextProvider({
  children,
  value = defaultState,
}: {
  children: React.ReactNode;
  value?: ContentFormState;
}) {
  return <ContentFormContext.Provider value={value}>{children}</ContentFormContext.Provider>;
}

export const useContentFormContext = () => useContext(ContentFormContext);
