import { useState } from "react";
import { Star } from "lucide-react";
import { FieldSet, type FieldProps } from "../form/fieldset";

export interface RatingProps extends Omit<FieldProps, "value" | "onChange"> {
  value?: number;
  max?: number;
  onChange?: (value: number) => void;
  size?: number;
  color?: string;
}

export function Rating({
  value,
  defaultValue,
  max = 5,
  onChange,
  label,
  invalid = false,
  className,
  errorText,
  helperText,
  size = 24,
  color = "#f5b50a",
}: RatingProps) {
  const isControlled = value !== undefined;
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const current = hoverValue ?? (isControlled ? value : defaultValue);
  const innerValue = isControlled ? value : defaultValue;

  return (
    <FieldSet
      invalid={invalid}
      className={className}
      label={label}
      errorText={errorText}
      helperText={helperText}
    >
      <div className="flex gap-0 items-center">
        {Array.from({ length: max }, (_, i) => {
          const index = i + 1;
          const filled = index <= (current as number);

          return (
            <Star
              key={index}
              size={size}
              color={filled ? color : "rgba(255, 255, 255, 0.3)"}
              fill={filled ? color : "none"}
              className="cursor-pointer transition-all duration-150"
              onMouseEnter={() => setHoverValue(index)}
              onMouseLeave={() => setHoverValue(null)}
              onClick={() => {
                if (innerValue === index) onChange?.(0);
                else onChange?.(index);
              }}
            />
          );
        })}
        <span className="text-sm ml-2">( {innerValue} )</span>
      </div>
    </FieldSet>
  );
}
