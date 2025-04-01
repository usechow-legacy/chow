import React from "react";
import { Button } from "./button";
import { LoaderCircle } from "lucide-react";

type Props = {
  children: React.ReactNode;
  isPending?: boolean;
};

export function ButtonWithLoader({
  children,
  isPending = false,
  ...props
}: Props & React.ComponentProps<typeof Button>) {
  return (
    <Button size="sm" type="submit" disabled={isPending} {...props}>
      {isPending ? (
        <div className="ui:relative">
          <div className="ui:absolute ui:top-1/2 ui:left-1/2 ui:transform ui:-translate-x-1/2 ui:-translate-y-1/2">
            <LoaderCircle
              className="ui:animate-spin"
              size={16}
              strokeWidth={2}
              aria-hidden="true"
            />
          </div>
          <div className="ui:opacity-0">{children}</div>
        </div>
      ) : (
        <div>{children}</div>
      )}
    </Button>
  );
}
