import { getEntities } from "@/lib/services/entities.service";
import { getFields } from "@/lib/services/fields.service";
import { Entity, EntityTypesEnum, Field, FieldType } from "@chow/shared";
import {
  Combobox,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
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
          <div className="mb-2 flex items-center justify-between gap-1">
            <FormLabel htmlFor={field.name} className="leading-6">
              Description
            </FormLabel>

            <span className="text-xs text-muted-foreground">Optional</span>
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
        <div className="relative flex w-full items-start gap-2 rounded-lg border border-input p-4 shadow-sm shadow-black/5 has-[[data-state=checked]]:border-ring">
          <Switch
            disabled={isUpdate}
            checked={field.value}
            onCheckedChange={field.onChange}
            className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 [&_span]:data-[state=checked]:translate-x-4 rtl:[&_span]:data-[state=checked]:-translate-x-2"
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
        <div className="relative flex w-full items-start gap-2 rounded-lg border border-input p-4 shadow-sm shadow-black/5 has-[[data-state=checked]]:border-ring">
          <Switch
            disabled={isUpdate}
            checked={field.value}
            onCheckedChange={field.onChange}
            className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 [&_span]:data-[state=checked]:translate-x-4 rtl:[&_span]:data-[state=checked]:-translate-x-2"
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
    </div>
  );
}
