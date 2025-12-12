import { useController } from "react-hook-form";
import type { Control } from "react-hook-form";
import { convertToOptions } from "../helpers";
import { useId, useMemo } from "react";
import { useWhyRender } from "@/hooks";
import { Fields } from "../types";

export interface DynamicFieldWrapperProps {
  field: string;
  props: any;
  uiProps: any;
  defaultValue?: any;
  invalid?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  required?: boolean;
  onChange?: (e: React.ChangeEvent<any>) => void;
  onBlur?: (e: React.FocusEvent<any>) => void;
  control: Control<any>;
}

export function DynamicFieldWrapper({
  field,
  props,
  uiProps,
  invalid = false,
  readOnly = false,
  disabled = false,
  required = false,
  control,
}: DynamicFieldWrapperProps) {
  const uiFieldType =
    props.type.match(/integer/) && uiProps?.["ui:widget"] === "text"
      ? "number"
      : uiProps?.["ui:widget"] || "text";
  const FieldComponent =
    Fields[uiFieldType as keyof typeof Fields] || Fields["text"];
  const className =
    uiProps?.["ui:classNames"] || uiProps?.["ui:options"]?.["className"] || "";

  const {
    field: controllerField,
    fieldState: { error },
  } = useController({ name: field, control });

  const errorText = error?.message as string | undefined;
  const helperText = uiProps?.["ui:help"] as string | undefined;

  const identifier = props?.title || props?.name || props?.id || useId();

  const label = props?.title || uiProps?.["ui:label"] || identifier;

  const options = useMemo(
    () => convertToOptions(props, uiProps),
    [props, uiProps]
  );

  useWhyRender(`DynamicField - ${uiFieldType}`, {
    field,
    uiProps,
    invalid,
    readOnly,
    disabled,
    required,
  });

  return (
    <>
      <FieldComponent
        label={label}
        type={uiFieldType}
        placeholder={props.placeholder}
        required={required}
        invalid={!!error}
        errorText={errorText}
        helperText={helperText}
        options={options}
        name={controllerField.name}
        defaultValue={controllerField.value}
        onChange={controllerField.onChange}
        onBlur={controllerField.onBlur}
        className={className}
      />
      {/*<pre className="text-xs">{JSON.stringify(error, null, 2)}</pre>*/}
    </>
  );
}
