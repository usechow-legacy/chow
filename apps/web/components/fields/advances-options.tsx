import { CreateFieldInput, EntityTypesEnum, FieldType } from "@chow/shared";
import { Input } from "@/components/ui/input";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useFormContext, UseFormReturn } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import { Combobox } from "@chow/ui";
import { getEntities } from "@/lib/services/entities.service";

type Props = {
  fieldType: FieldType;
  form: UseFormReturn<CreateFieldInput, any, undefined>;
  isUpdate?: boolean;
};

export function FieldDetailWrapper({ children }: { children: React.ReactNode }) {
  return <div className="ui-flex ui-flex-col ui-px-6 ui-gap-4 ui-border-t ui-pt-4">{children}</div>;
}

export function FieldDetailInputs({ fieldType, form, isUpdate = false }: Props) {
  switch (fieldType) {
    case FieldType.TEXT:
    case FieldType.RICH_TEXT:
    case FieldType.EMAIL:
    case FieldType.HIDDEN_TEXT:
    case FieldType.DATE: {
      return (
        <FieldDetailWrapper>
          <PlaceholderField />
        </FieldDetailWrapper>
      );
    }

    case FieldType.BOOLEAN: {
      return (
        <FieldDetailWrapper>
          <DescriptionField />
        </FieldDetailWrapper>
      );
    }

    case FieldType.NUMBER:
    case FieldType.DECIMAL_NUMBER: {
      return (
        <FieldDetailWrapper>
          <PlaceholderField />

          <IsDecimalField form={form} isUpdate={isUpdate} />
        </FieldDetailWrapper>
      );
    }

    case FieldType.MEDIA: {
      return (
        <FieldDetailWrapper>
          <HasMultipleValuesField form={form} isUpdate={isUpdate} />
        </FieldDetailWrapper>
      );
    }

    case FieldType.RELATION: {
      return (
        <FieldDetailWrapper>
          <EntityCombobox />
        </FieldDetailWrapper>
      );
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
  form: UseFormReturn<CreateFieldInput, any, undefined>;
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
          <div className="ui-mb-2 ui-flex ui-items-center ui-justify-between ui-gap-1">
            <FormLabel htmlFor={field.name} className="ui-leading-6">
              Description
            </FormLabel>

            <span className="ui-text-xs ui-text-muted-foreground">Optional</span>
          </div>
          <FormControl>
            <Textarea placeholder="Description" className="ui-resize-none" {...field} />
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

function IsDecimalField({ form, isUpdate = false }: FieldProps) {
  return (
    <FormField
      control={form.control}
      name="isDecimal"
      render={({ field }) => (
        <div className="ui-relative ui-flex ui-w-full ui-items-start ui-gap-2 ui-rounded-lg ui-border ui-border-input ui-p-4 ui-shadow-sm ui-shadow-black/5 has-[[data-state=checked]]:ui-border-ring">
          <Switch
            disabled={isUpdate}
            checked={field.value}
            onCheckedChange={field.onChange}
            className="ui-order-1 ui-h-4 ui-w-6 after:ui-absolute after:ui-inset-0 [&_span]:ui-size-3 [&_span]:data-[state=checked]:ui-translate-x-4 rtl:[&_span]:data-[state=checked]:-ui-translate-x-2"
          />
          <div className="ui-grid ui-grow ui-gap-2">
            <FormLabel>Allow Decimals?</FormLabel>
            <FormDescription>Toggle to allow decimal numbers in the input field.</FormDescription>
          </div>
        </div>
      )}
    />
  );
}

function HasMultipleValuesField({ form, isUpdate = false }: FieldProps) {
  return (
    <FormField
      control={form.control}
      name="hasMultipleValues"
      render={({ field }) => (
        <div className="ui-relative ui-flex ui-w-full ui-items-start ui-gap-2 ui-rounded-lg ui-border ui-border-input ui-p-4 ui-shadow-sm ui-shadow-black/5 has-[[data-state=checked]]:ui-border-ring">
          <Switch
            disabled={isUpdate}
            checked={field.value}
            onCheckedChange={field.onChange}
            className="ui-order-1 ui-h-4 ui-w-6 after:ui-absolute after:ui-inset-0 [&_span]:ui-size-3 [&_span]:data-[state=checked]:ui-translate-x-4 rtl:[&_span]:data-[state=checked]:-ui-translate-x-2"
          />
          <div className="ui-grid ui-grow ui-gap-2">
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
