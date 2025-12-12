import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ request }) => {
  const url = new URL(request.url);
  const rating = url.searchParams.get("rating");
  const uiSchema = url.searchParams.get("ui-schema");

  if (uiSchema === "none") {
    return new Response(JSON.stringify({}), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(
    JSON.stringify({
      "ui:order": ["name", "email", "rating", "tags", "*", "colors"],
      name: {
        "ui:widget": "text",
        "ui:label": "Name",
        "ui:placeholder": "Enter your name",
        "ui:help": "This is your full name",
        "ui:options": {
          errorMessages: {
            required: "Name is required",
            invalid: "Invalid name provided",
          },
        },
      },
      rating: {
        "ui:widget": rating === "custom" ? "rating" : "text",
        "ui:label": "Rating",
        "ui:placeholder": "Vote from 0 to 5",
      },
      email: {
        "ui:widget": "email",
        "ui:label": "E-mail Address",
        "ui:placeholder": "Enter your e-mail",
        "ui:help": "We will send you confirmations in this email.",
        "ui:options": {
          errorMessages: {
            required: "E-mail is required",
            invalid: "Invalid e-mail provided",
          },
        },
      },
      colors: {
        "ui:widget": "checkboxes",
        "ui:label": "Colors",
        "ui:placeholder": "Select a color",
        "ui:help": "Choose your favorite color",
        "ui:options": {
          className: "bg-purple-900/30 flex-col gap-0",
          errorMessages: {
            required: "Color is required",
            invalid: "Invalid color provided",
          },
        },
      },
      choices: {
        "ui:widget": "select",
        "ui:label": "Choices",
        "ui:placeholder": "Select an option",
        "ui:help": "Choose an option",
        "ui:options": {
          className: "bg-purple-900/30 flex-col gap-0",
          errorMessages: {
            required: "An option is required",
            invalid: "Invalid option provided",
          },
        },
      },
      tags: {
        "ui:widget": "checkboxes",
        "ui:label": "Tags",
        "ui:options": {
          className: "bg-purple-900/30 flex-col md:flex-row gap-0 md:gap-4",
        },
      },
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
};
