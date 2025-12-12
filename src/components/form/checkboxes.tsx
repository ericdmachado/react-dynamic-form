import type { FieldProps } from "./fieldset";
import { Checkbox, Label } from "@/ui";
import { FieldSet } from "./fieldset";
import { cn } from "@/lib/utils";

export interface CheckboxOption {
  label: string;
  value: any;
}

export interface CheckboxesProps extends Omit<FieldProps, "defaultValue"> {
  options?: CheckboxOption[];
  defaultValue?: any[];
}

export function Checkboxes({
  defaultValue = [],
  value,
  label,
  options,
  invalid = false,
  disabled = false,
  name,
  onChange,
  errorText,
  helperText,
  className,
}: CheckboxesProps) {
  const selectedValues = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
    ? defaultValue
    : [];

  const normalize = (v: any) =>
    typeof v === "object" && v !== null ? JSON.stringify(v) : String(v);

  const onChangeHandler = (
    checked: boolean | "indeterminate",
    checkboxValue: any
  ) => {
    const normalizedValue = normalize(checkboxValue);

    const updated = checked
      ? [...selectedValues, checkboxValue]
      : selectedValues.filter((v) => normalize(v) !== normalizedValue);

    onChange?.({
      target: {
        name,
        value: updated,
      },
    } as any);
  };

  return (
    <FieldSet
      label={label}
      invalid={invalid}
      errorText={errorText}
      helperText={helperText}
    >
      <div className={cn("flex w-full gap-6 flex-wrap", className)}>
        {options?.map((option, index) => {
          const normalizedOptionValue = normalize(option.value);

          const isChecked = selectedValues.some(
            (v) => normalize(v) === normalizedOptionValue
          );

          return (
            <div
              key={`${normalizedOptionValue}-${index}`}
              className="flex items-center gap-2 h-[36px]"
            >
              <Checkbox
                checked={isChecked}
                disabled={disabled}
                id={normalizedOptionValue}
                onCheckedChange={(checked) =>
                  onChangeHandler(checked, option.value)
                }
              />

              <Label htmlFor={normalizedOptionValue} className="capitalize">
                {option.label}
              </Label>
            </div>
          );
        })}
      </div>
    </FieldSet>
  );
}
