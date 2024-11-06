"use client";

import { Cross2Icon } from "@radix-ui/react-icons";
import { useState } from "react";

export default function Banner({ children }: { children: React.ReactNode }) {
  const [isHidden, setIsHidden] = useState(false);

  if (isHidden) {
    return null;
  }

  return (
    <div className="flex flex-row items-center bg-primary-500 w-full text-white text-center py-2 text-sm font-medium justify-center space-x-2">
      {children}
      <Cross2Icon className="cursor-pointer" onClick={() => setIsHidden(true)} />
    </div>
  );
}
