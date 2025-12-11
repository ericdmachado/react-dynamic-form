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
  defaultValue,
  placeholder,
  label,
  options,
  invalid = false,
  disabled = false,
}: FieldSelectProps) {
  return (
    <FieldSet label={label} invalid={invalid}>
      <BaseSelect
        defaultValue={defaultValue}
        aria-invalid={invalid}
        disabled={disabled}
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
