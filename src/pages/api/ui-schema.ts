import type { APIRoute } from "astro";

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({
      name: {
        "ui:widget": "text",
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
        "ui:widget": "number",
        "ui:placeholder": "Vote from 0 to 5",
      },
      email: {
        "ui:widget": "email",
        "ui:placeholder": "Enter your e-mail",
        "ui:help": "We will send you confirmations in this email.",
        "ui:options": {
          errorMessages: {
            required: "Email is required",
            format: "Enter a valid email.",
            invalid: "Invalid email provided",
          },
        },
      },
      colors: {
        "ui:widget": "select",
        "ui:placeholder": "Select a color",
        "ui:help": "Choose your favorite color",
        "ui:options": {
          errorMessages: {
            required: "Color is required",
            invalid: "Invalid name provided",
          },
        },
      },
      tags: {
        "ui:widget": "checkboxes",
      },
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
};
