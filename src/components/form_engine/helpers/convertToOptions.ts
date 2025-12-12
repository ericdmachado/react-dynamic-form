export function convertToOptions(fieldSchema: any, uiFieldSchema?: any) {
  console.log({ fieldSchema });

  if (fieldSchema?.type === "integer" && Array.isArray(fieldSchema?.enum)) {
    return fieldSchema?.enum?.map((value: any, index: number) => ({
      label: fieldSchema?.enumNames
        ? fieldSchema?.enumNames?.[index]
        : String(value),
      value,
    }));
  }

  if (
    fieldSchema?.type === "array" &&
    Array.isArray(fieldSchema?.items?.enum)
  ) {
    return fieldSchema.items.enum.map((value: any, index: number) => ({
      label: fieldSchema?.items?.enumNames
        ? fieldSchema?.items?.enumNames?.[index]
        : String(value),
      value,
    }));
  }

  return undefined;
}
