"use client";

import { Entity } from "@/lib/entities/entity.entity";
import { createContext, useContext } from "react";
import { UseFormReturn } from "react-hook-form";

type EntityFormType = Pick<Entity, "logicalName" | "physicalName" | "description" | "section">;

type EntityFormState = {
  form: UseFormReturn<EntityFormType> | null;
  pending: boolean;
};

const defaultState: EntityFormState = {
  form: null,
  pending: false,
};

export const EntityFormContext = createContext<EntityFormState>(defaultState);

export default function EntityFormContextProvider({
  children,
  value = defaultState,
}: {
  children: React.ReactNode;
  value?: EntityFormState;
}) {
  return <EntityFormContext.Provider value={value}>{children}</EntityFormContext.Provider>;
}

export const useEntityFormContext = () => useContext(EntityFormContext);
