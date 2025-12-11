export function convertToDefaultValues(schema: any, data: any) {
  const defaultValues: any = {};

  if (schema.properties) {
    for (const key in schema.properties) {
      if (data && data[key] !== undefined) {
        defaultValues[key] = data[key];
      } else {
        const property = schema.properties[key];
        if (property.type === "string") {
          defaultValues[key] = "";
        } else if (property.type.match(/integer|number/)) {
          defaultValues[key] = 0;
        } else if (property.type === "array") {
          defaultValues[key] = [];
        } else if (property.type === "object") {
          defaultValues[key] = {};
        } else if (property.type === "boolean") {
          defaultValues[key] = false;
        } else {
          defaultValues[key] = null;
        }
      }
    }
  }

  return defaultValues;
}
