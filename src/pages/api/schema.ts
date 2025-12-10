import type { APIRoute } from "astro";

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({
      title: "Dynamic Form Schema",
      description: "A schema for generating dynamic forms",
      type: "object",
      required: ["name", "colors"],
      properties: {
        name: {
          type: "string",
          title: "Nome",
        },
        colors: {
          type: "array",
          title: "Cores",
          items: {
            type: "object",
            properties: {
              cor: {
                type: "string",
                title: "Cor",
              },
              id: {
                type: "string",
                title: "id",
              },
            },
            required: ["cor", "id"],
          },
        },
        tags: {
          type: "array",
          title: "Tags",
          items: {
            type: "string",
          },
        },
      },
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
};
