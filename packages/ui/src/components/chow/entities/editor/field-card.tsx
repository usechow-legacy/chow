import { twMerge } from "tailwind-merge";
import { Label } from "@/components/ui/label";
import { Field } from "@repo/shared";
import { fieldsData } from "@/lib/types/fields";

type Props = {
  field: Field;
};

export function FieldCard({
  field,
  className = "",
}: Props & React.ComponentProps<"div">) {
  const currentFieldData = fieldsData.find((item) => item.id === field.type);
  if (!currentFieldData) {
    throw new Error("Field type not found");
  }
  const Icon = currentFieldData.icon;

  return (
    <div
      className={twMerge(
        "ui-inline-flex ui-py-2 ui-px-4 ui-items-center ui-gap-4 ui-border ui-rounded-md ui-transition-colors ui-cursor-pointer hover:ui-bg-accent hover:ui-text-accent-foreground focus-visible:ui-outline-none focus-visible:ui-ring-1 focus-visible:ui-ring-ring disabled:ui-pointer-events-none",
        className,
      )}
    >
      <Icon className="ui-size-8 ui-shrink-0 ui-text-muted-foreground/80" />

      <div className="ui-grid ui-grow ui-gap-2">
        <Label>
          {field.logicalName}{" "}
          <span className="ui-text-xs ui-font-normal ui-leading-[inherit] ui-text-muted-foreground">
            #{field.physicalName}
          </span>
        </Label>
        <p className="ui-text-xs ui-text-muted-foreground">
          {field.description}
        </p>
      </div>
    </div>
  );
}
