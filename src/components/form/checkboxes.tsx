import { cn } from "@/lib/utils";
import type { FieldProps } from "./fieldset";
import { FieldSet } from "./fieldset";
import {
  Select as BaseSelect,
  Checkbox,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui";

export interface FieldSelectProps extends FieldProps {
  options?: { label: string; value: any }[];
}

export function Checkboxes({
  defaultValue,
  placeholder,
  label,
  options,
  invalid = false,
  disabled = false,
  className,
}: FieldSelectProps) {
  return (
    <FieldSet label={label} invalid={invalid}>
      <div className={cn("flex w-full", className)}>
        {options?.map((option, index) => (
          <Checkbox key={`option-${index}`} value={option?.value}>
            {option?.label}
          </Checkbox>
        ))}
      </div>
    </FieldSet>
  );
}
