"use client";

import { Model } from "@/lib/entities/model.entity";
import { createContext, useContext } from "react";

type EditorState = {
  dialogs: {
    selectFieldType: boolean;
    field: boolean;
  };
  models: Array<Model>;
};

const defaultState: EditorState = {
  dialogs: {
    selectFieldType: false,
    field: false,
  },
  models: [],
};

export const EditorContext = createContext<EditorState>(defaultState);

export default function EditorContextProvider({
  children,
  value = defaultState,
}: {
  children: React.ReactNode;
  value?: EditorState;
}) {
  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>;
}

export const useEditorContext = () => useContext(EditorContext);
