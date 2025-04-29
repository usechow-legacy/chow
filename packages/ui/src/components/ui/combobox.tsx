"use client";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, LoaderCircleIcon, X } from "lucide-react";
import * as React from "react";

export type ComboboxOption = {
  value: string;
  label: string;
};

type Props = {
  options: Array<ComboboxOption>;
  value: string | string[];
  onChange: (value: string | string[]) => void;
  onInputChange?: (value: string) => void;
  placeholder?: string;
  emptyMessage?: string;
  className?: string;
  inputClassName?: string;
  dropdownClassName?: string;
  disabled?: boolean;
  multiple?: boolean;
  isPending?: boolean;
};

export function Combobox({
  options,
  value,
  onChange,
  onInputChange,
  placeholder = "Select an option",
  emptyMessage = "No results found.",
  className,
  inputClassName,
  dropdownClassName,
  disabled = false,
  multiple = false,
  isPending = false,
}: Props) {
  const [open, setOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Get selected values as array for consistent handling
  const selectedValues = React.useMemo(() => {
    return multiple
      ? Array.isArray(value)
        ? value
        : []
      : typeof value === "string"
        ? [value]
        : [];
  }, [value, multiple]);

  // Get selected options based on values
  const selectedOptions = React.useMemo(() => {
    return options.filter((option) => selectedValues.includes(option.value));
  }, [options, selectedValues]);

  // Initialize input value from selected option (only for single select mode)
  React.useEffect(() => {
    if (!multiple && typeof value === "string") {
      if (value) {
        const selectedOption = options.find((option) => option.value === value);
        if (selectedOption) {
          setInputValue(selectedOption.label);
        }
      } else if (value === "") {
        setInputValue("");
      }
    }
  }, [value, multiple, options]);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        // In multiple mode, clear input when closing dropdown
        if (multiple) {
          setInputValue("");
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [multiple]);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();

    const newValue = e.target.value;
    setInputValue(newValue);
    if (onInputChange) {
      onInputChange(newValue);
    }

    // Always show dropdown when typing
    if (!open) {
      setOpen(true);
    }
  };

  // Handle option selection
  const handleSelect = (option: ComboboxOption) => {
    if (multiple) {
      const newValues = selectedValues.includes(option.value)
        ? selectedValues.filter((v) => v !== option.value)
        : [...selectedValues, option.value];

      onChange(newValues);
      setInputValue(""); // Clear input after selection in multiple mode
    } else {
      onChange(option.value);
      setInputValue(option.label);
      setOpen(false);
    }

    // Ensure input keeps focus after selection
    inputRef.current?.focus();
  };

  // Clear the input and selection
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setInputValue("");
    onChange(multiple ? [] : "");
    // Keep focus on input after clearing
    inputRef.current?.focus();
  };

  // Remove a single selected item (for multiple mode)
  const handleRemoveItem = (valueToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (multiple && Array.isArray(value)) {
      const newValues = value.filter((v) => v !== valueToRemove);
      onChange(newValues);
    }
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "ArrowDown" && !open) {
      setOpen(true);
    }
  };

  return (
    <div ref={containerRef} className={cn("ui:relative ui:w-full", className)}>
      <div className="ui:relative">
        <Input
          ref={inputRef}
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          placeholder={placeholder}
          className={cn("ui:w-full ui:pr-10", inputClassName)}
          disabled={disabled}
          aria-expanded={open}
        />
        <div className="ui:absolute ui:right-0 ui:top-0 ui:flex ui:h-full ui:items-center ui:pr-3">
          {isPending ? (
            <LoaderCircleIcon
              className="ui:size-3.5 ui:animate-spin"
              aria-hidden="true"
            />
          ) : (!multiple && inputValue) || (multiple && inputValue) ? (
            <X
              className="ui:size-3.5 ui:cursor-pointer ui:text-muted-foreground ui:hover:text-foreground"
              onClick={handleClear}
            />
          ) : (
            <ChevronsUpDown
              className="ui:size-3.5 ui:text-muted-foreground"
              onClick={() => {
                if (!disabled) {
                  setOpen(!open);
                  inputRef.current?.focus();
                }
              }}
            />
          )}
        </div>
      </div>

      {open && (
        <div
          ref={dropdownRef}
          className={cn(
            "ui:absolute ui:z-50 ui:mt-1 ui:max-h-60 ui:w-full ui:overflow-auto ui:rounded-md ui:border ui:bg-popover ui:p-1 ui:text-popover-foreground ui:shadow-md",
            dropdownClassName,
          )}
        >
          {options.length === 0 ? (
            <div className="ui:py-6 ui:text-center ui:text-sm ui:text-muted-foreground">
              {emptyMessage}
            </div>
          ) : (
            <div className="ui:py-1">
              {options.map((option) => (
                <div
                  key={option.value}
                  className={cn(
                    "ui:relative ui:flex ui:cursor-pointer ui:select-none ui:items-center ui:justify-between ui:rounded-sm ui:px-2 ui:py-1.5 ui:text-sm ui:outline-none",
                    selectedValues.includes(option.value)
                      ? "ui:text-accent-foreground"
                      : "ui:hover:bg-accent ui:hover:text-accent-foreground",
                  )}
                  onClick={() => handleSelect(option)}
                >
                  {option.label}

                  <Check
                    className={cn(
                      "ui:mr-2 ui:size-3.5",
                      selectedValues.includes(option.value)
                        ? "ui:opacity-100"
                        : "ui:opacity-0",
                    )}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {multiple && selectedOptions.length > 0 && (
        <div className="ui:flex ui:flex-wrap ui:gap-1 ui:mt-2">
          {selectedOptions.map((option) => (
            <Badge
              key={option.value}
              variant="secondary"
              className="ui:flex ui:items-center ui:gap-1"
            >
              {option.label}
              <X
                className="ui:size-3 ui:cursor-pointer"
                onClick={(e) => handleRemoveItem(option.value, e)}
              />
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
