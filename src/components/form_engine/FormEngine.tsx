import { convertToZodSchema, convertToDefaultValues } from "./helpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components";
import { useEffect } from "react";

export interface FormEngineProps {
  schema: any;
  onSubmit: (data: any) => void;
  onChange?: (data: any) => void;
  uiSchema?: any;
  data?: any;
  children?: React.ReactElement;
}

const Fields = {
  text: Form.FieldSet,
  email: Form.FieldSet,
  select: Form.Select,
  checkboxes: Form.Checkboxes,
} satisfies Record<string, React.FC<any>>;

function parseFieldOptions(fieldSchema: any) {
  console.info(fieldSchema);

  if (Array.isArray(fieldSchema?.enum)) {
    return fieldSchema.enum.map((value: any, index: number) => ({
      label: fieldSchema.enumNames
        ? fieldSchema.enumNames[index]
        : String(value),
      value,
    }));
  }
  return undefined;
}

export function FormEngine({
  onSubmit,
  onChange,
  schema,
  uiSchema,
  data,
  children,
}: FormEngineProps) {
  const initialValues = convertToDefaultValues(schema, data);
  const zodSchema = convertToZodSchema(schema, uiSchema);

  const form = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(zodSchema),
    mode: "all",
  });

  const onSubmitHandler = form.handleSubmit((data) => {
    onSubmit(data);
  });

  useEffect(() => {
    form.reset(data);
  }, [data]);

  return (
    <>
      <form
        onSubmit={onSubmitHandler}
        //onChange={(e) => onChange?.(e.formData)}
        className="flex flex-col gap-4"
      >
        {Object.keys(schema.properties).map((field: string, index: number) => {
          const fieldProps = schema.properties?.[field];
          const uiFieldType = uiSchema?.[field]?.["ui:widget"] || "text";

          const FieldComponent = Fields[uiFieldType as keyof typeof Fields];

          const error = form.formState.errors[field]?.message as
            | string
            | undefined;

          const identifier =
            fieldProps?.title || fieldProps?.name || fieldProps?.id || index;

          const label = fieldProps?.title;

          return (
            <FieldComponent
              key={`field-${index}`}
              label={label}
              //name={field.name}
              //type={fieldProps.type}
              placeholder={fieldProps.placeholder}
              required={fieldProps.required}
              invalid={!!error}
              errorText={error}
              //helperText={fieldUiSchema?.helperText}
              options={parseFieldOptions(fieldProps)}
              defaultValue={initialValues[field]}
              onChange={(e) => {
                form.setValue(field, e.target.value, {
                  shouldDirty: true,
                  shouldValidate: true,
                });
                form.trigger(field);
              }}
              onBlur={() => form.trigger(field)}
            />
          );
        })}
        {children}
      </form>

      <pre className="text-xs">
        {JSON.stringify({ initialValues }, null, 2)}
      </pre>
    </>
  );
}

FormEngine.displayName = "FormEngine";
