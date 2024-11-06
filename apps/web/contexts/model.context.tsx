"use client";

import { Entity } from "@/lib/entities/entity.entity";
import { Media } from "@/lib/entities/media.entity";
import { Model } from "@/lib/entities/model.entity";
import { Table } from "@tanstack/react-table";
import React, { createContext, useContext } from "react";

type ModelState = {
  project: string | null;
  model: Entity | null;
  models: Array<Model> | [];
  media: Array<Media> | [];
  content?: {
    table: Table<Record<string, unknown>> | null;
    setTable: (table: Table<Record<string, unknown>>) => void;
  };
};

const defaultState: ModelState = {
  project: null,
  model: null,
  models: [],
  media: [],
  content: { table: null, setTable: (table) => {} },
};

export const ModelContext = createContext<ModelState>(defaultState);

export default function ModelContextProvider({
  children,
  value = defaultState,
}: {
  children: React.ReactNode;
  value?: ModelState;
}) {
  const [table, setTable] = React.useState<Table<Record<string, unknown>> | null>(null);

  return <ModelContext.Provider value={{ ...value, content: { table, setTable } }}>{children}</ModelContext.Provider>;
}

export const useModelContext = () => useContext(ModelContext);
