import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/ui";
import { useId } from "react";

export interface FieldsetProps {
  label?: string;
  description?: string;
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
}

export function Fieldset({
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
  onChange,
}: FieldsetProps) {
  const fieldId = id || name || useId();

  return (
    <Field data-invalid={invalid} className="gap-1">
      {label && (
        <FieldLabel className="m-0 px-3 gap-0" htmlFor={fieldId}>
          {label}
          {required ? <span className="text-red-400">*</span> : ""}
        </FieldLabel>
      )}
      {type.match(/text|email|password|number/) && (
        <Input
          id={fieldId}
          placeholder={placeholder}
          required={required}
          aria-invalid={invalid}
          defaultValue={defaultValue}
          value={value}
          onChange={onChange}
          className="px-3 m-0"
          type={type}
        />
      )}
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

Fieldset.displayName = "Fieldset";
