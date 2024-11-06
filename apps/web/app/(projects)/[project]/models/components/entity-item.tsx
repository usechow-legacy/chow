"use client";

import { Entity } from "@/lib/entities/entity.entity";
import { StackIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { useParams } from "next/navigation";
import { twMerge } from "tailwind-merge";

export default function EntityItem({ entity }: { entity: Entity }) {
  const params = useParams<{ project: string; model: string }>();
  return (
    <Link href={`/${params.project}/models/${entity.physicalName}/content`}>
      <div
        className={twMerge(
          "flex flex-row items-center space-x-3 text-sm px-[32px] py-2 transition-colors cursor-pointer w-full",
          params.model === entity.physicalName.toString()
            ? "bg-secondary text-white"
            : "hover:bg-secondary hover:text-white",
        )}
      >
        <StackIcon />
        <span>{entity.logicalName}</span>
      </div>
    </Link>
  );
}
