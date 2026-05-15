"use client";

import { useState } from "react";
import { ZnText } from "@/core/ui";
import { loginSchema } from "@/features/auth/schemas";
import { useRouter } from "next/navigation";
import { Cpu, AlertCircle } from "lucide-react";
import { ZnForm, ZnFormConfig, useApi, ZnConfig } from "@/core";

export default function LoginPage() {
  const { request, isLoading: isLoggingIn } = useApi();
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formConfig: ZnFormConfig = {
    fields: [
      {
        key: "username",
        type: "text",
        label: "Usuario",
        placeholder: "Introduce tu nombre de usuario",
        required: true,
      },
      {
        key: "password",
        type: "password",
        label: "Contraseña",
        required: true,
      }
    ],
    submitLabel: "Iniciar Sesión",
  };

  const handleLogin = async (data: any) => {
    setErrorMessage(null);
    
    try {
      const result = await request(ZnConfig.api.endpoints.login, {
        method: "POST",
        body: JSON.stringify(data),
      });

      // Guardar token y perfil
      document.cookie = `${ZnConfig.auth.tokenKey}=${result.token}; path=/; max-age=${ZnConfig.auth.sessionTimeout}; samesite=lax`;
      localStorage.setItem("zn_user_profile", JSON.stringify(result.user));
      
      router.push("/dashboard");
      router.refresh(); 
    } catch (error: any) {
      setErrorMessage(error.message || "Credenciales inválidas. Por favor, verifica tus datos.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8 p-8 rounded-2xl border bg-card shadow-xl">
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
            <Cpu className="h-8 w-8" />
          </div>
          <ZnText variant="title" weight="bold">
            AI Orchestra
          </ZnText>
          <ZnText variant="subtitle">
            Plataforma Agéntica Enterprise
          </ZnText>
        </div>

        {errorMessage && (
          <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-3 text-destructive animate-in fade-in zoom-in duration-200">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <ZnText variant="small" weight="medium">{errorMessage}</ZnText>
          </div>
        )}

        <ZnForm 
          config={formConfig} 
          onSubmit={handleLogin} 
          schema={loginSchema} 
        />

        <div className="text-center">
          <ZnText variant="small">
            ¿No tienes cuenta? <span className="text-primary cursor-pointer hover:underline">Solicitar acceso</span>
          </ZnText>
        </div>
      </div>
    </div>
  );
}
