import { useId } from "react";
import type { FieldProps } from "./fieldset";
import { FieldSet } from "./fieldset";
import {
  Select as BaseSelect,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui";

export interface FieldSelectProps extends FieldProps {
  options?: { label: string; value: any }[];
}

export function Select({
  id,
  name,
  defaultValue,
  placeholder,
  label,
  options,
  invalid = false,
  onChange,
  errorText,
  helperText,
  disabled = false,
}: FieldSelectProps) {
  const fieldId = id || name || useId();

  return (
    <FieldSet
      label={label}
      invalid={invalid}
      errorText={errorText}
      helperText={helperText}
      name={fieldId}
    >
      <BaseSelect
        name={fieldId}
        value={defaultValue}
        aria-invalid={invalid}
        disabled={disabled}
        onValueChange={(value) => {
          const newValue = String(value).match(/^\d+$/) ? Number(value) : value;
          onChange?.({
            target: {
              name: fieldId,
              value: newValue,
            },
          } as any);
        }}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options?.map((option, index) => (
            <SelectItem key={`option-${index}`} value={option?.value}>
              {option?.label}
            </SelectItem>
          ))}
        </SelectContent>
      </BaseSelect>
    </FieldSet>
  );
}
