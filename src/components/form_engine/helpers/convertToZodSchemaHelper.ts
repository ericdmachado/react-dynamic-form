import { z } from "zod";

export function convertToZodSchema(schema: any, uiSchema: any) {
  const parseProperty = (propertyKey: string, propertySchema: any) => {
    let zodType: any;

    switch (propertySchema.type) {
      case "string":
        zodType = z.string();
        if (propertySchema.format === "email") {
          zodType = zodType.email(
            uiSchema?.[propertyKey]?.["ui:options"]?.errorMessages?.format ||
              "Invalid email format"
          );
        }
        break;
      case "integer":
        zodType = z.number().int();
        if (propertySchema.minimum !== undefined) {
          zodType = zodType.min(
            propertySchema.minimum,
            uiSchema?.[propertyKey]?.["ui:options"]?.errorMessages?.min ||
              `Minimum value is ${propertySchema.minimum}`
          );
        }
        if (propertySchema.maximum !== undefined) {
          zodType = zodType.max(
            propertySchema.maximum,
            uiSchema?.[propertyKey]?.["ui:options"]?.errorMessages?.max ||
              `Maximum value is ${propertySchema.maximum}`
          );
        }
        break;
      case "array":
        if (propertySchema.items.type === "object") {
          const itemSchema = z.object(
            Object.fromEntries(
              Object.entries(propertySchema.items.properties).map(
                ([key, value]: [string, any]) => [
                  key,
                  parseProperty(key, value),
                ]
              )
            )
          );
          zodType = z.array(itemSchema);
        } else {
          const itemType = parseProperty(propertyKey, propertySchema.items);
          zodType = z.array(itemType);
        }
        break;
      default:
        zodType = z.any();
    }

    if (
      schema.required &&
      Array.isArray(schema.required) &&
      schema.required.includes(propertyKey)
    ) {
      zodType = zodType.refine(
        (val: any) => val !== undefined && val !== null,
        {
          message:
            uiSchema?.[propertyKey]?.["ui:options"]?.errorMessages?.required ||
            `${propertyKey} is required`,
        }
      );
    } else {
      zodType = zodType.optional();
    }

    return zodType;
  };

  const zodSchemaShape: any = {};
  for (const [key, value] of Object.entries(schema.properties)) {
    zodSchemaShape[key] = parseProperty(key, value);
  }

  return z.object(zodSchemaShape);
}
