import { twMerge } from "tailwind-merge";
import { Field, FieldType } from "@chow/shared";
import { fieldsData } from "@/lib/types/fields";

type Props = {
  field: Field;
};

export function FieldCard({
  field,
  className = "",
}: Props & React.ComponentProps<"div">) {
  const currentFieldData = fieldsData.find(
    (item) =>
      item.id ===
      (field.type === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : field.type),
  );
  if (!currentFieldData) {
    console.log(currentFieldData, field);
    throw new Error("Field type not found");
  }
  const Icon = currentFieldData.icon;

  return (
    <div
      className={twMerge(
        "ui:inline-flex ui:w-full ui:py-2.5 ui:px-4 ui:items-center ui:gap-4 ui:border ui:rounded-md ui:transition-colors ui:cursor-pointer ui:hover:bg-accent ui:hover:text-accent-foreground ui:focus-visible:outline-hidden ui:focus-visible:ring-1 ui:focus-visible:ring-ring ui:disabled:pointer-events-none",
        className,
      )}
    >
      <Icon className="ui:size-6 ui:shrink-0 ui:text-muted-foreground/80" />

      <div className="ui:grid ui:grow ui:gap-1 ui:justify-start">
        <p className="ui:text-sm">{field.logicalName}</p>

        <p className="ui:text-xs ui:text-muted-foreground ui:text-left">
          #{field.physicalName}
        </p>
      </div>
    </div>
  );
}
