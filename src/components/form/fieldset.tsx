import { cn } from "@/lib/utils";
import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/ui";
import { isValidElement, useId } from "react";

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
}: FieldProps) {
  const fieldId = id || name || useId();
  const isControlled = value !== undefined;

  return (
    <Field data-invalid={invalid} className={cn("gap-1", className)}>
      {label && (
        <FieldLabel className="m-0 px-3 gap-0" htmlFor={fieldId}>
          {label}
          {required ? <span className="text-red-400">*</span> : ""}
        </FieldLabel>
      )}
      {type.match(/text|email|password|number/) &&
        !isValidElement(children) && (
          <Input
            id={fieldId}
            placeholder={placeholder}
            required={required}
            aria-invalid={invalid}
            defaultValue={defaultValue}
            className="px-3 m-0"
            type={type}
            disabled={disabled}
            readOnly={readOnly}
            {...(isControlled
              ? { value, onChange, onBlur }
              : { defaultValue, onChange, onBlur })}
          />
        )}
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
