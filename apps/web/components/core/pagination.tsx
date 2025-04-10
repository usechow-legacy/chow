"use client";

import { PaginationActions, Pagination as PaginationComponent, PaginationPage } from "@chow/ui";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useCallback } from "react";

type Props = {
  total: number;
};

export default function Pagination({ total }: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const page = Number(searchParams.get("page") || "0");
  const size = Number(searchParams.get("limit") || "20");

  const updateQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);

      return params.toString();
    },
    [searchParams],
  );

  const handleQueryPush = (name: string, value: string) => {
    router.push(`?${updateQueryString(name, value)}`);
  };

  return (
    <PaginationComponent>
      <PaginationPage onValueChange={(value) => handleQueryPush("limit", value)} defaultValue={String(size)} />

      <PaginationActions
        size={size}
        page={page}
        total={total}
        onClick={(value) => handleQueryPush("page", String(value))}
      />
    </PaginationComponent>
  );
}
