import { getEntities } from "@/lib/services/entities.service";
import { EntityTypesEnum, FieldType } from "@chow/shared";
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
} from "@chow/ui";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

type Props = {
  isUpdate?: boolean;
};

export function FieldDetailWrapper({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-4">{children}</div>;
}

export function AdvancedOptions({ isUpdate = false }: Props) {
  const form = useFormContext();
  const fieldType = form.watch("fieldType");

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
      return <EntityCombobox />;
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

function EntityCombobox() {
  const [entities, setEntities] = useState<Array<{ value: string; label: string }>>([]);

  useEffect(() => {
    const fetchEntities = async () => {
      const data = await getEntities({ type: EntityTypesEnum.MODELS, project: "acme_project" });
      console.log({ data });
    };

    fetchEntities();
  }, []);

  return (
    <Combobox
      items={[
        { value: "option-1", label: "Option 1" },
        { value: "option-2", label: "Option 2" },
        { value: "option-3", label: "Option 3" },
      ]}
    />
  );
}
