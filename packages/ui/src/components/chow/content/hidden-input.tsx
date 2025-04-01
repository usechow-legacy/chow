"use client";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Field } from "@chow/shared";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useFormContext } from "react-hook-form";

type Props = {
  currentField: Field;
};

export function HiddenInput({ currentField }: Props) {
  const form = useFormContext();
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const toggleVisibility = () => setIsVisible((prevState) => !prevState);

  return (
    <FormField
      control={form.control}
      name={currentField.physicalName}
      render={({ field }) => (
        <FormItem>
          <div className="ui:flex ui:items-center ui:justify-between">
            <FormLabel>{currentField.logicalName}</FormLabel>

            {!currentField.required && (
              <Label className="ui:text-xs ui:text-muted-foreground">
                Optional
              </Label>
            )}
          </div>

          <FormControl>
            <div className="ui:relative">
              <Input
                placeholder={
                  currentField.placeholder || currentField.logicalName
                }
                type={isVisible ? "text" : "password"}
                {...field}
              />
              <button
                className="ui:absolute ui:inset-y-0 ui:end-0 ui:flex ui:h-full ui:w-9 ui:items-center ui:justify-center ui:rounded-e-lg ui:text-muted-foreground/80 ui:outline-offset-2 ui:transition-colors ui:hover:text-foreground ui:focus:z-10 ui:focus-visible:outline ui:focus-visible:outline-2 ui:focus-visible:outline-ring/70 ui:disabled:pointer-events-none ui:disabled:cursor-not-allowed ui:disabled:opacity-50"
                type="button"
                onClick={toggleVisibility}
                aria-label={isVisible ? "Hide text" : "Show text"}
                aria-pressed={isVisible}
                aria-controls="password"
              >
                {isVisible ? (
                  <EyeOff size={16} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Eye size={16} strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>
          </FormControl>

          {currentField.description && (
            <FormDescription>{currentField.description}</FormDescription>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
