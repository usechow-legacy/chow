"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, X } from "lucide-react";
import * as React from "react";

export type ComboboxOption = {
  value: string;
  label: string;
};

type Props = {
  options: Array<ComboboxOption>;
  value: string;
  onChange: (value: string) => void;
  onInputChange?: (value: string) => void;
  placeholder?: string;
  emptyMessage?: string;
  className?: string;
  inputClassName?: string;
  dropdownClassName?: string;
  disabled?: boolean;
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
}: Props) {
  const [open, setOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState("");
  const [filteredOptions, setFilteredOptions] =
    React.useState<Array<ComboboxOption>>(options);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Initialize input value from selected option
  React.useEffect(() => {
    if (value) {
      const selectedOption = options.find((option) => option.value === value);
      if (selectedOption) {
        setInputValue(selectedOption.label);
      }
    } else if (value === "") {
      setInputValue("");
    }
  }, [value, options]);

  // Filter options based on input
  React.useEffect(() => {
    if (inputValue === "") {
      setFilteredOptions(options);
    } else {
      const filtered = options.filter((option) =>
        option.label.toLowerCase().includes(inputValue.toLowerCase()),
      );
      setFilteredOptions(filtered);
    }
  }, [inputValue, options]);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    event?.preventDefault();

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
    onChange(option.value);
    setInputValue(option.label);
    setOpen(false);
    // Ensure input keeps focus after selection
    inputRef.current?.focus();
  };

  // Clear the input and selection
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setInputValue("");
    onChange("");
    // Keep focus on input after clearing
    inputRef.current?.focus();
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
          {inputValue ? (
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
          {filteredOptions.length === 0 ? (
            <div className="ui:py-6 ui:text-center ui:text-sm ui:text-muted-foreground">
              {emptyMessage}
            </div>
          ) : (
            <div className="ui:py-1">
              {filteredOptions.map((option) => (
                <div
                  key={option.value}
                  className={cn(
                    "ui:relative ui:flex ui:cursor-pointer ui:select-none ui:items-center ui:rounded-sm ui:px-2 ui:py-1.5 ui:text-sm ui:outline-none",
                    value === option.value
                      ? "ui:bg-accent ui:text-accent-foreground"
                      : "ui:hover:bg-accent ui:hover:text-accent-foreground",
                  )}
                  onClick={() => handleSelect(option)}
                >
                  <Check
                    className={cn(
                      "ui:mr-2 ui:size-3.5",
                      value === option.value
                        ? "ui:opacity-100"
                        : "ui:opacity-0",
                    )}
                  />
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
