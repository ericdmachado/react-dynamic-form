import { convertToZodSchema, convertToDefaultValues } from "./helpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { DynamicFieldWrapper } from "./components";
import { useForm } from "react-hook-form";
import { useWhyRender } from "@/hooks";
import { useEffect } from "react";

export interface FormEngineProps {
  schema: any;
  onSubmit: (data: any) => void;
  onChange?: (data: any) => void;
  uiSchema?: any;
  data?: any;
  children?: React.ReactElement;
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

  useWhyRender("FormEngine", {
    onSubmit,
    onChange,
    schema,
    uiSchema,
    data,
  });

  const form = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(zodSchema),
    mode: "all",
  });

  const onSubmitHandler = form.handleSubmit((data) => onSubmit(data));

  useEffect(() => {
    form.reset(data);
  }, [data]);

  return (
    <>
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col gap-4"
        noValidate
      >
        {Object.keys(schema?.properties).map((field: string, index: number) => {
          return (
            <DynamicFieldWrapper
              key={index}
              field={field}
              props={schema?.properties?.[field]}
              uiProps={uiSchema?.[field]}
              required={schema?.required?.includes(field)}
              control={form.control}
            />
          );
        })}
        {children}
      </form>
      {/*<pre className="text-xs">{JSON.stringify(form.watch(), null, 2)}</pre>*/}
    </>
  );
}

FormEngine.displayName = "FormEngine";
