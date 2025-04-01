import { getEntities } from "@/lib/services/entities.service";
import { getFields } from "@/lib/services/fields.service";
import { Entity, EntityTypesEnum, Field, FieldType, RelationType } from "@chow/shared";
import {
  cn,
  Combobox,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Textarea,
  useFormContext,
} from "@chow/ui";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type Props = {
  fieldType: FieldType;
  isUpdate?: boolean;
};

export function FieldDetailWrapper({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-4">{children}</div>;
}

export function AdvancedOptions({ fieldType, isUpdate = false }: Props) {
  switch (Number(fieldType)) {
    case FieldType.TEXT:
    case FieldType.RICH_TEXT:
    case FieldType.EMAIL:
    case FieldType.HIDDEN_TEXT:
    case FieldType.DATE: {
      return <PlaceholderField />;
    }

    case FieldType.BOOLEAN: {
      return <DescriptionField />;
    }

    case FieldType.NUMBER:
    case FieldType.DECIMAL_NUMBER: {
      return (
        <FieldDetailWrapper>
          <PlaceholderField />

          <IsDecimalField isUpdate={isUpdate} />
        </FieldDetailWrapper>
      );
    }

    case FieldType.MEDIA: {
      return <HasMultipleValuesField isUpdate={isUpdate} />;
    }

    case FieldType.RELATION: {
      return <RelationField isUpdate={isUpdate} />;
    }
    case FieldType.UUID: {
      throw new Error(`Implement case: ${fieldType}`);
    }

    default: {
      throw new Error(`Unkown field type: ${fieldType}`);
    }
  }
}

type FieldProps = {
  isUpdate?: boolean;
};

function DescriptionField() {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name="description"
      render={({ field }) => (
        <FormItem>
          <div className="flex items-center justify-between">
            <FormLabel htmlFor={field.name} className="leading-6">
              Description
            </FormLabel>

            <Label className="text-xs text-muted-foreground">Optional</Label>
          </div>
          <FormControl>
            <Textarea placeholder="Description" className="resize-none" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function PlaceholderField() {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name="placeholder"
      render={({ field }) => (
        <FormItem>
          <FormLabel htmlFor={field.name}>Placeholder</FormLabel>

          <FormControl>
            <Input placeholder="Placeholder..." {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function IsDecimalField({ isUpdate = false }: FieldProps) {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name="isDecimal"
      render={({ field }) => (
        <div className="relative flex w-full items-start gap-2 rounded-lg border border-input p-4 shadow-xs shadow-black/5 has-data-[state=checked]:border-ring">
          <Switch
            disabled={isUpdate}
            checked={field.value}
            onCheckedChange={field.onChange}
            className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 data-[state=checked]:[&_span]:translate-x-4 data-[state=checked]:[&_span]:rtl:-translate-x-2"
          />
          <div className="grid grow gap-2">
            <FormLabel>Allow Decimals?</FormLabel>
            <FormDescription>Toggle to allow decimal numbers in the input field.</FormDescription>
          </div>
        </div>
      )}
    />
  );
}

function HasMultipleValuesField({ isUpdate = false }: FieldProps) {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name="hasMultipleValues"
      render={({ field }) => (
        <div className="relative flex w-full items-start gap-2 rounded-lg border border-input p-4 shadow-xs shadow-black/5 has-data-[state=checked]:border-ring">
          <Switch
            disabled={isUpdate}
            checked={field.value}
            onCheckedChange={field.onChange}
            className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 data-[state=checked]:[&_span]:translate-x-4 data-[state=checked]:[&_span]:rtl:-translate-x-2"
          />
          <div className="grid grow gap-2">
            <FormLabel>Allow multiple uploads?</FormLabel>
            <FormDescription>Toggle to allow uploading multiple files.</FormDescription>
          </div>
        </div>
      )}
    />
  );
}

function EntityCombobox({
  entities,
  disabled,
}: {
  entities: Array<{ value: string; label: string }>;
  disabled: boolean;
}) {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name="targetEntity"
      render={({ field }) => (
        <FormItem>
          <FormLabel htmlFor={field.name}>Entity</FormLabel>

          <FormControl>
            <Combobox items={entities} {...field} disabled={disabled} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function FieldCombobox({ fields, disabled }: { fields: Array<{ value: string; label: string }>; disabled: boolean }) {
  const form = useFormContext();

  return (
    <FormField
      disabled={fields.length < 1 ? true : undefined} // if I pass false to the condition eract gives a warning (temporary fix?)
      control={form.control}
      name="displayField"
      render={({ field }) => (
        <FormItem>
          <FormLabel htmlFor={field.name}>Field</FormLabel>

          <FormControl>
            <Combobox items={fields} {...field} disabled={disabled} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

const relationTypes = [
  { value: RelationType.ONE_TO_ONE, label: "One to One" },
  { value: RelationType.ONE_TO_MANY, label: "One to Many" },
  { value: RelationType.MANY_TO_MANY, label: "Many to Many" },
];

function RelationTypeRadio({ isUpdate }: FieldProps) {
  const form = useFormContext();

  return (
    <FormField
      disabled={isUpdate || undefined}
      control={form.control}
      name="relationType"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Type</FormLabel>

          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              value={field.value}
              defaultValue={field.value}
              className="grid grid-cols-3 gap-2"
            >
              {relationTypes.map((relation) => (
                <FormItem key={`${field.name}-${relation.value}`}>
                  <label
                    id={`${field.name}-${relation.value}`}
                    className={cn(
                      "border-input has-data-[state=checked]:border-ring focus-within:border-ring focus-within:ring-ring/50 relative flex cursor-pointer flex-col items-center gap-3 rounded-md border px-2 py-3 text-center shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
                      relation.value === field.value && "border-ring ring-ring/50 ring-[3px]",
                      isUpdate && "cursor-not-allowed opacity-50",
                    )}
                  >
                    <FormControl>
                      <RadioGroupItem
                        disabled={isUpdate || undefined}
                        id={`${field.name}-${relation.value}`}
                        value={relation.value}
                        className="sr-only after:absolute after:inset-0"
                      />
                    </FormControl>

                    <p className="text-foreground text-sm leading-none">{relation.label}</p>
                  </label>
                </FormItem>
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function RelationField({ isUpdate = false }: FieldProps) {
  const form = useFormContext();
  const params = useParams<{ project: string }>();
  const [entities, setEntities] = useState<Array<Entity>>([]);
  const [fields, setFields] = useState<Array<Field>>([]);

  const targetEntity = form.watch("targetEntity") as string | undefined;

  useEffect(() => {
    if (params.project) {
      const fetchEntities = async () => {
        const data = await getEntities({ type: EntityTypesEnum.MODELS, project: params.project });
        setEntities(data);
      };

      fetchEntities();
    }
  }, [params.project]);

  useEffect(() => {
    const entity = entities.find((entity) => entity.id === Number(targetEntity));

    if (!isUpdate && !entity) {
      setFields([]);
      form.setValue("displayField", "");
    }

    if (params.project && entity) {
      const fetchFields = async () => {
        const data = await getFields({ project: params.project, entity: entity.physicalName });

        setFields(data);
      };

      fetchFields();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.project, targetEntity, entities]);

  return (
    <div className="flex flex-col gap-4">
      <div className="inline-flex gap-4">
        <EntityCombobox
          entities={entities.map((entity) => ({ value: String(entity.id), label: entity.logicalName }))}
          disabled={isUpdate}
        />

        <FieldCombobox
          fields={fields.map((field) => ({ value: String(field.id), label: field.logicalName }))}
          disabled={isUpdate}
        />
      </div>

      <RelationTypeRadio isUpdate={isUpdate} />
    </div>
  );
}
