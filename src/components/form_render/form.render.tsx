import { Fieldset } from "@/components";
import { useFetchData } from "@/hooks";
import { Button } from "@/ui";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

interface RenderFormProps {
  schema: any;
}

function getDefaultValues(schema: any) {
  const defaultValues: any = {};

  if (schema && schema.properties) {
    for (const key in schema.properties) {
      if (schema.properties.hasOwnProperty(key)) {
        const property = schema.properties[key];
        if (property.type === "string") {
          defaultValues[key] = "";
        } else if (property.type === "array") {
          defaultValues[key] = [];
        } else if (property.type === "object") {
          defaultValues[key] = {};
        }
      }
    }
  }

  return defaultValues;
}

export function FormRender({ schema }: RenderFormProps) {
  const { loading, data } = useFetchData("api/data");
  const [savedData, setSavedData] = useState<any>(null);

  const form = useForm({
    defaultValues: getDefaultValues(schema),
  });

  const onSubmit = form.handleSubmit((formData) => setSavedData(formData));

  useEffect(() => {
    if (data && !loading) form.reset(data);
  }, [data, loading]);

  return (
    <>
      <div className="bg-slate-800 h-full p-4">
        <h3 className="text-md border-b pb-2 mb-2">{schema?.title} - Form</h3>

        <form className="flex flex-col gap-4" onSubmit={onSubmit}>
          <Fieldset
            invalid={false}
            label={schema?.properties.name.title}
            placeholder="Field placeholder"
            defaultValue={data?.name}
            required={schema?.required?.includes("name")}
            onChange={(e) => form.setValue("name", e.target.value)}
          />

          <div className="w-full flex justify-end mt-4 px-3 gap-2">
            <Button type="reset" variant="ghost">
              Cancel
            </Button>
            <Button type="submit">Submit</Button>
          </div>
        </form>
      </div>
      <div className="flex flex-col bg-slate-900 h-full p-4">
        <div className="flex-1">
          <h3 className="text-md border-b pb-2 mb-2">Initial Form Data</h3>
          <pre className="text-xs">
            {JSON.stringify({ formData: data }, null, 2)}
          </pre>
        </div>

        <div className="flex-1">
          <h3 className="text-md border-b pb-2 mb-2">Saved Form Data</h3>
          <pre className="text-xs">
            {JSON.stringify({ formData: savedData }, null, 2)}
          </pre>
        </div>
      </div>
    </>
  );
}

FormRender.displayName = "FormRender";
