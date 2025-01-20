import { Label } from "@/components/ui/label";
import { Field } from "@repo/shared";
import { CaseSensitive } from "lucide-react";
import { twMerge } from "tailwind-merge";

type Props = {
  field: Field;
};

export function FieldCard({
  field,
  className = "",
}: Props & React.ComponentProps<"div">) {
  return (
    <div
      className={twMerge(
        "ui-inline-flex ui-py-2 ui-px-4 ui-items-center ui-gap-4 ui-border ui-rounded-md ui-transition-colors ui-cursor-pointer hover:ui-bg-accent hover:ui-text-accent-foreground focus-visible:ui-outline-none focus-visible:ui-ring-1 focus-visible:ui-ring-ring disabled:ui-pointer-events-none",
        className,
      )}
    >
      <CaseSensitive className="ui-size-8 ui-opacity-70" />

      <div className="ui-grid ui-grow ui-gap-2">
        <Label>
          {field.logicalName}{" "}
          <span className="ui-text-xs ui-font-normal ui-leading-[inherit] ui-text-muted-foreground">
            #{field.physicalName}
          </span>
        </Label>{" "}
        <p className="ui-text-xs ui-text-muted-foreground">
          {field.description}
        </p>
      </div>
    </div>
  );
}
