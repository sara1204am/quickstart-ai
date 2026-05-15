import React from "react";
import { z } from "zod";
import { ZnForm, ZnFormConfig } from "@/core/forms";

// Esquema Zod con validaciones
export const ProfileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email format"),
  phoneNumber: z.string().optional(),
  username: z.string().min(1, "Username is required"),
  office: z.string().optional(),
  role: z.string().optional(),
});

interface ProfileFormProps {
  initialData?: any;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({ initialData, onSuccess, onCancel }) => {
  const formConfig: ZnFormConfig = {
    className: "md:grid-cols-2", // Layout a 2 columnas
    submitLabel: "Save Changes",
    secondaryAction: onCancel ? { label: "Cancel", onClick: onCancel, variant: "outline" } : undefined,
    fields: [
      { key: "firstName", label: "First name", type: "text", required: true },
      { key: "lastName", label: "Last name", type: "text", required: true },
      { key: "email", label: "Email", type: "text", required: true },
      { key: "phoneNumber", label: "Phone number", type: "text" },
      { key: "username", label: "Username", type: "text", required: true },
      { key: "office", label: "Office", type: "text", disabled: true }, // Readonly hint from design
      { key: "role", label: "Role", type: "text", disabled: true },     // Readonly hint from design
    ],
  };

  const handleSubmit = async (data: any) => {
    console.log("Form submitted with data:", data);
    // Simular llamada a API
    if (onSuccess) onSuccess();
  };

  return (
    <ZnForm
      config={formConfig}
      schema={ProfileSchema}
      initialValues={initialData}
      onSubmit={handleSubmit}
    />
  );
};
