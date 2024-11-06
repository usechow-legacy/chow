import { Field } from "@/lib/entities/field.entity";
import { fieldData, FieldType } from "@/lib/enums/field-type.enum";
import FieldDialog from "./field-dialog";

export default function FieldItem({ field }: { field: Field }) {
  return (
    <FieldDialog key={field.physicalName} fieldType={field.type} field={field}>
      <div className="flex flex-row items-center justify-between w-full p-1 transition-colors rounded-md cursor-pointer hover:bg-secondary">
        <div className="flex flex-row items-center space-x-4">
          <div className="flex items-center justify-center rounded-md size-10">
            {fieldData[field.type === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : field.type].getIcon("size-4")}
          </div>

          <div className="text-left">
            <div className="flex flex-row items-baseline space-x-1">
              <h2 className="text-sm font-medium">{field.logicalName}</h2>
              <p className="text-sm text-dark-gray">#{field.physicalName}</p>
            </div>
            <p className="text-sm text-dark-gray">{field.description}</p>
          </div>
        </div>

        <span className="px-2 py-0.5 text-xs bg-secondary border border-tertiary rounded-sm">
          {fieldData[field.type === FieldType.DECIMAL_NUMBER ? FieldType.NUMBER : field.type].label}
        </span>
      </div>
    </FieldDialog>
  );
}
