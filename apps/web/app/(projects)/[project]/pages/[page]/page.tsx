import { EntityTypesEnum } from "@repo/shared";
import { EntitiesHeader } from "@repo/ui";
import React from "react";

export default function Page() {
  return (
    <div>
      <EntitiesHeader entityType={EntityTypesEnum.PAGES} section="Blog" entity="Article" />
    </div>
  );
}
