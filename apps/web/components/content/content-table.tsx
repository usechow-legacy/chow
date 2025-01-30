"use client";

import { ContentTableBody, ContentTableHeader, ContentTableRow } from "@chow/ui";
import { useParams, useRouter } from "next/navigation";

export default function ContentTableContent() {
  const router = useRouter();
  const params = useParams<{ project: string; entity: string }>();

  return (
    <>
      <ContentTableHeader />
      <ContentTableBody>
        {(row) => (
          <ContentTableRow
            key={row.id}
            row={row}
            onClick={() =>
              router.push(`/${params.project}/models/${params.entity}/content/${row.getValue("id") as string}`)
            }
          />
        )}
      </ContentTableBody>
    </>
  );
}
