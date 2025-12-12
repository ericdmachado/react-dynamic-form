import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
} from "@/ui";
import { CircleMinus, CirclePlus } from "lucide-react";
import { isValidElement, useRef } from "react";
import { cn } from "@/lib/utils";
export interface FieldProps {
  label?: string;
  error?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  errorText?: string;
  helperText?: string;
  invalid?: boolean;
  required?: boolean;
  type?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  readOnly?: boolean;
  children?: React.ReactNode;
  className?: string;
  min?: number;
  max?: number;
  step?: number;
}

export function FieldSet({
  label,
  id,
  name,
  placeholder,
  errorText,
  helperText,
  invalid = false,
  required = false,
  type = "text",
  defaultValue,
  value,
  disabled = false,
  readOnly = false,
  className,
  children,
  onChange,
  onBlur,
  min,
  max,
  step = 1,
}: FieldProps) {
  const fieldId = id || name;
  const isControlled = value !== undefined;
  const inputRef = useRef<HTMLInputElement>(null);

  const onStepChange = (action: "stepUp" | "stepDown", e: React.MouseEvent) => {
    e.preventDefault();
    if (inputRef.current) {
      inputRef.current[action]();
      inputRef.current?.focus();
      const event = new Event("input", { bubbles: true });
      inputRef.current.dispatchEvent(event);
    }
  };

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;

    let parsedValue: number | null = null;

    if (type === "number" && String(raw).match(/^-?\d*\.?\d*$/)) {
      const parsed = parseFloat(raw);
      parsedValue = isNaN(parsed) ? null : parsed;
    }

    onChange?.({
      ...e,
      target: {
        ...e.target,
        value: raw,
        parsedValue,
      },
    } as any);
  };

  return (
    <Field data-invalid={invalid} className={cn("gap-1", className)}>
      {label && (
        <FieldLabel className="m-0 px-3 gap-0" htmlFor={fieldId}>
          {label}
          {required ? <span className="text-red-400">*</span> : ""}
        </FieldLabel>
      )}
      <div className="flex items-center gap-0">
        {type.match(/text|email|password|number/) &&
          !isValidElement(children) && (
            <Input
              id={fieldId}
              name={fieldId}
              placeholder={placeholder}
              required={required}
              aria-invalid={invalid}
              className="px-3 m-0"
              type={type}
              autoComplete="off"
              disabled={disabled}
              readOnly={readOnly}
              ref={inputRef}
              min={type === "number" ? min : undefined}
              max={type === "number" ? max : undefined}
              step={type === "number" ? step : undefined}
              {...(isControlled
                ? { value, onChange: onChangeHandler, onBlur }
                : { defaultValue, onChange: onChangeHandler, onBlur })}
            />
          )}

        {type === "number" && !isValidElement(children) && (
          <>
            <Button
              size="icon"
              variant="ghost"
              onClick={(e) => onStepChange("stepDown", e)}
            >
              <CircleMinus />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={(e) => onStepChange("stepUp", e)}
            >
              <CirclePlus />
            </Button>
          </>
        )}
      </div>
      {isValidElement(children) ? children : null}
      {errorText && invalid && (
        <FieldError className="px-3 m-0 text-xs">{errorText}</FieldError>
      )}
      {helperText && !invalid && (
        <FieldDescription className="px-3 m-0 text-xs">
          {helperText}
        </FieldDescription>
      )}
    </Field>
  );
}

FieldSet.displayName = "FieldSet";
