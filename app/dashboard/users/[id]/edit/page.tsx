"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ZnText, ZnButton } from "@/core/ui";
import { ArrowLeft } from "lucide-react";
import { useUserServices } from "@/generated/users/services";
import { UserForm } from "@/generated/users/UserForm";

export default function UserEditPage() {
  const { id } = useParams();
  const router = useRouter();
  const { getMany } = useUserServices();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadData(id as string);
    }
  }, [id]);

  const loadData = async (userId: string) => {
    setLoading(true);
    try {
      const data = await getMany({ where: { id: userId } });
      if (Array.isArray(data) && data.length > 0) {
        setUser(data[0]);
      }
    } catch (error) {
      console.error("Error loading user", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = () => {
    router.push(`/dashboard/users/${id}`);
  };

  return (
    <div className="space-y-8 transition-all duration-700 ease-in-out">
      <div className="flex justify-between items-center border-b pb-4">
        <div className="flex items-center gap-4">
          <ZnButton variant="ghost" size="icon" onClick={() => router.push(`/dashboard/users/${id}`)}>
            <ArrowLeft className="h-5 w-5" />
          </ZnButton>
          <ZnText variant="title" weight="bold" className="text-primary text-2xl tracking-tight">
            Editar Usuario
          </ZnText>
        </div>
      </div>
      
      <div className="bg-background rounded-3xl border shadow-lg p-8">
        {loading ? (
          <div className="flex justify-center p-8"><ZnText>Cargando datos...</ZnText></div>
        ) : user ? (
          <UserForm 
            initialData={user}
            // Asumiendo que UserForm acepta callbacks (esto depende de su implementación actual)
            // Si no acepta callbacks, simplemente hará lo que esté definido internamente
          />
        ) : (
          <div className="flex justify-center p-8"><ZnText>Usuario no encontrado</ZnText></div>
        )}
      </div>
    </div>
  );
}
