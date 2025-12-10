import { useForm } from "react-hook-form";
import { Form } from "@/components";
import { useEffect } from "react";
import { Button } from "@/ui";

export interface FormEngineProps {
  schema: any;
  onSubmit: (data: any) => void;
  uiSchema?: any;
  data: any;
  children?: React.ReactElement;
}

export function FormEngine({
  onSubmit,
  schema,
  uiSchema,
  data,
  children,
}: FormEngineProps) {
  return <form className="flex flex-col gap-4">{children}</form>;
}

FormEngine.displayName = "FormEngine";
