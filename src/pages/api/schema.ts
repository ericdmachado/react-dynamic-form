import type { APIRoute } from "astro";

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({
      title: "Dynamic Form Schema",
      description: "A schema for generating dynamic forms",
      type: "object",
      required: ["name", "email", "colors"],
      properties: {
        name: {
          type: "string",
        },
        rating: {
          type: "integer",
          minimum: 0,
          maximum: 5,
        },
        email: {
          type: "string",
          format: "email",
        },
        colors: {
          type: "string",
          enum: [
            {
              id: 1,
              cor: "red",
            },
            {
              id: 2,
              cor: "green",
            },
            {
              id: 3,
              cor: "blue",
            },
            {
              id: 4,
              cor: "yellow",
            },
          ],
        },
        choices: {
          type: "string",
          enum: [
            {
              id: 1,
              label: "Option 1",
              value: "option-1",
            },
            {
              id: 2,
              label: "Option 2",
              value: "option-2",
            },
            {
              id: 3,
              label: "Option 3",
              value: "option-3",
            },
            {
              id: 4,
              label: "Option 4",
              value: "option-4",
            },
          ],
        },
        tags: {
          type: "array",
          items: {
            type: "string",
            enum: ["website", "database"],
          },
          uniqueItems: true,
        },
      },
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
};
