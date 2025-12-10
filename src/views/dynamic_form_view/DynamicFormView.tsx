import { Preview, FormEngine } from "@/components";
import { useFetchData } from "@/hooks";
import { Form } from "@/components";
import { useState } from "react";
import { Button } from "@/ui";

interface DynamicFormViewProps {
  schema: any;
}

export function DynamicFormView({ schema }: DynamicFormViewProps) {
  const formData = useFetchData("api/data");
  const uiSchema = useFetchData("api/ui-schema");
  const [savedData, setSavedData] = useState<any>(null);
  const isLoading = formData.loading || uiSchema.loading;

  return (
    <>
      <div className="bg-slate-800 h-full p-4">
        <h3 className="text-md border-b pb-2 mb-2">{schema?.title} - Form</h3>
        {isLoading && <Form.Skeleton />}
        {!isLoading && (
          <FormEngine
            schema={schema}
            uiSchema={uiSchema.data}
            data={formData.data}
            onSubmit={(model) => setSavedData(model)}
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
      <div className="flex flex-col bg-slate-900 h-full p-4">
        <div className="flex-1">
          <h3 className="text-md border-b pb-2 mb-2">Initial Form Data</h3>
          {formData.loading && <Preview.Skeleton />}
          {!formData.loading && (
            <Preview.Data data={{ formData: formData.data }} />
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
