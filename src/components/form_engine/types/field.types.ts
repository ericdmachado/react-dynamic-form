import { Form, Rating } from "@/components";

export const Fields = {
  text: Form.FieldSet,
  number: Form.FieldSet,
  email: Form.FieldSet,
  select: Form.Select,
  checkboxes: Form.Checkboxes,
  rating: Rating,
} satisfies Record<string, React.FC<any>>;
