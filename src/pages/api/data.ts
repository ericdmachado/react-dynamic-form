import type { APIRoute } from "astro";

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({
      name: "Jose",
      email: "jose.pereira@ymail.com",
      rating: 4,
      colors: [
        {
          cor: "verde",
          id: 1,
        },
        {
          cor: "azul",
          id: 2,
        },
      ],
      choices: 1,
      tags: ["website", "database"],
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
};
