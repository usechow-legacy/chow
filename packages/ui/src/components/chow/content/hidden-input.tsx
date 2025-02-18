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
          <div className="ui-mb-2 ui-flex ui-items-center ui-justify-between ui-gap-1">
            <FormLabel>{currentField.logicalName}</FormLabel>

            {!currentField.required && (
              <span className="ui-text-xs ui-text-muted-foreground">
                Optional
              </span>
            )}
          </div>

          <FormControl>
            <div className="ui-relative">
              <Input
                placeholder={
                  currentField.placeholder || currentField.logicalName
                }
                type={isVisible ? "text" : "password"}
                {...field}
              />
              <button
                className="ui-absolute ui-inset-y-0 ui-end-0 ui-flex ui-h-full ui-w-9 ui-items-center ui-justify-center ui-rounded-e-lg ui-text-muted-foreground/80 ui-outline-offset-2 ui-transition-colors hover:ui-text-foreground focus:ui-z-10 focus-visible:ui-outline focus-visible:ui-outline-2 focus-visible:ui-outline-ring/70 disabled:ui-pointer-events-none disabled:ui-cursor-not-allowed disabled:ui-opacity-50"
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
