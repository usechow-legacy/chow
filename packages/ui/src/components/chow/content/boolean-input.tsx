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
          <div className="ui:flex ui:w-full ui:items-center ui:justify-between ui:gap-2 ui:rounded-md ui:border ui:p-4 ui:h-[60px] ui:shadow-xs ui:transition-[color,box-shadow] ui:outline-hidden">
            <div className="ui:grid ui:grow ui:gap-2">
              <FormLabel>{currentField.logicalName}</FormLabel>

              {currentField.description && (
                <FormDescription>{currentField.description}</FormDescription>
              )}
            </div>

            <FormControl>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </FormControl>
          </div>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
