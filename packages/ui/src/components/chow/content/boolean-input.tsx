import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui";
import { Switch } from "@/components/ui/switch";
import { Field } from "@chow/shared";
import { useFormContext } from "react-hook-form";

type Props = {
  currentField: Field;
};

export function BooleanInput({ currentField }: Props) {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name={currentField.physicalName}
      render={({ field }) => (
        <FormItem>
          <div className="ui-border-input has-data-[state=checked]:ui-border-ring ui-relative ui-flex ui-w-full ui-items-center ui-justify-between ui-gap-2 ui-rounded-md ui-border ui-p-4 ui-h-[60px] ui-shadow-xs ui-outline-none">
            <FormControl>
              <Switch
                className="ui-order-1 ui-h-4 ui-w-6 after:ui-absolute after:ui-inset-0 [&_span]:ui-size-3 data-[state=checked]:[&_span]:ui-translate-x-2 data-[state=checked]:[&_span]:rtl:-ui-translate-x-2"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>

            <div className="ui-grid ui-grow ui-gap-2">
              <FormLabel>{currentField.logicalName}</FormLabel>

              {currentField.description && (
                <FormDescription>{currentField.description}</FormDescription>
              )}
            </div>
          </div>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
