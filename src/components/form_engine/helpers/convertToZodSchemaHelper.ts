import { z } from "zod";

export function convertToZodSchema(schema: any, uiSchema: any) {
  const makeRequired = (
    propertyKey: string,
    zodSchema: any,
    propertySchema?: any
  ) => {
    const message =
      uiSchema?.[propertyKey]?.["ui:options"]?.errorMessages?.required ||
      `${propertyKey} is required`;

    if (propertySchema.type === "string") {
      return zodSchema.min(1, message);
    }

    if (propertySchema.type === "integer") {
      return zodSchema.refine((value: any) => Number.isFinite(value), message);
    }

    return zodSchema;
  };

  const parseProperty = (propertyKey: string, propertySchema: any) => {
    let zodType: any;

    const isRequired =
      Array.isArray(schema?.required) &&
      schema?.required?.includes(propertyKey);

    switch (propertySchema?.type) {
      case "string":
        zodType = isRequired
          ? makeRequired(propertyKey, z.string().trim(), propertySchema)
          : z.string().trim();
        if (propertySchema?.format === "email") {
          zodType = zodType.email(
            uiSchema?.[propertyKey]?.["ui:options"]?.errorMessages?.invalid ||
              "Invalid email address"
          );
        }
        break;
      case "integer": {
        zodType = isRequired
          ? makeRequired(propertyKey, z.coerce.number().int(), propertySchema)
          : z.coerce.number().int();

        if (Array.isArray(propertySchema?.enum)) {
          const enumValues = propertySchema.enum;

          zodType = zodType.refine(
            (value: number) => enumValues.includes(value),
            uiSchema?.[propertyKey]?.["ui:options"]?.errorMessages?.enum ||
              `Value must be one of: ${enumValues.join(", ")}`
          );
        }

        if (propertySchema?.minimum !== undefined) {
          zodType = zodType.min(
            propertySchema.minimum,
            uiSchema?.[propertyKey]?.["ui:options"]?.errorMessages?.min ||
              `Minimum value is ${propertySchema.minimum}`
          );
        }

        if (propertySchema?.maximum !== undefined) {
          zodType = zodType.max(
            propertySchema.maximum,
            uiSchema?.[propertyKey]?.["ui:options"]?.errorMessages?.max ||
              `Maximum value is ${propertySchema.maximum}`
          );
        }

        break;
      }
      case "array":
        if (propertySchema?.items?.type === "object") {
          const itemSchema = z.object(
            Object.fromEntries(
              Object.entries(propertySchema?.items?.properties).map(
                ([key, value]: [string, any]) => [
                  key,
                  parseProperty(key, value),
                ]
              )
            )
          );
          zodType = z.array(itemSchema);
        } else {
          const itemType = parseProperty(
            propertyKey,
            propertySchema?.items?.enum
          );
          zodType = z.array(itemType);
        }
        break;
      default:
        zodType = z.any();
    }

    if (!isRequired) {
      zodType = zodType.optional();
    }

    return zodType;
  };

  const zodSchemaShape: any = {};
  for (const [key, value] of Object.entries(schema?.properties)) {
    zodSchemaShape[key] = parseProperty(key, value);
  }

  return z.object(zodSchemaShape);
}
