import { Preview, FormEngine } from "@/components";
import { useFetchData } from "@/hooks";
import { Form } from "@/components";
import { useState } from "react";
import { Button } from "@/ui";

interface DynamicFormViewProps {
  schema: any;
  queryParams?: Record<string, string>;
}

export function DynamicFormView({ schema, queryParams }: DynamicFormViewProps) {
  const [savedData, setSavedData] = useState<any>(null);

  //return <pre>{JSON.stringify({ rating: queryParams?.rating })}</pre>;

  const formData = useFetchData("api/data");
  const uiSchema = useFetchData(
    `api/ui-schema?rating=${queryParams?.rating || ""}&ui-schema=${
      queryParams?.["ui-schema"] || ""
    }`
  );

  const isLoading = !!(formData?.loading || uiSchema?.loading);

  return (
    <>
      <div className="bg-slate-800 h-screen p-4 w-full overflow-auto">
        <h3 className="text-md border-b pb-2 mb-2">JSON Ui Schema</h3>
        {formData.loading && <Preview.Skeleton />}
        {!formData.loading && <Preview.Data data={uiSchema.values} />}
      </div>
      <div className="bg-slate-900 h-screen p-4 w-full overflow-auto">
        <h3 className="text-md border-b pb-2 mb-2">{schema?.title} - Form</h3>
        {isLoading && <Form.Skeleton />}
        {!isLoading && (
          <FormEngine
            schema={schema}
            uiSchema={uiSchema.values}
            data={formData.values}
            onSubmit={(model) => setSavedData(model)}
            onChange={(model) => console.info(model)}
          >
            <div className="w-full flex justify-end mt-4 px-3 gap-2">
              <Button type="reset" variant="ghost">
                Cancel
              </Button>
              <Button type="submit">Save Data</Button>
            </div>
          </FormEngine>
        )}
      </div>
      <div className="flex flex-col h-screen p-4 overflow-auto">
        <div className="flex-1">
          <h3 className="text-md border-b pb-2 mb-2">Initial Form Data</h3>
          {formData.loading && <Preview.Skeleton />}
          {!formData.loading && (
            <Preview.Data data={{ formData: formData.values }} />
          )}
        </div>
        <div className="flex-1">
          <h3 className="text-md border-b pb-2 mb-2">Saved Form Data</h3>
          {!savedData && (
            <p className="text-sm text-slate-400">No data saved yet.</p>
          )}
          {savedData && <Preview.Data data={{ savedData }} />}
        </div>
      </div>
    </>
  );
}

DynamicFormView.displayName = "DynamicFormView";
