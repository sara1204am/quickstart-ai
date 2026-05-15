"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ZnText, ZnButton } from "@/core/ui";
import { ArrowLeft } from "lucide-react";
import { useBeneficiaryServices } from "@/generated/beneficiaries/services";
import { BeneficiaryViewer } from "@/generated/beneficiaries/BeneficiaryViewer";

export default function BeneficiaryViewPage() {
  const { id } = useParams();
  const router = useRouter();
  const { getMany } = useBeneficiaryServices();
  const [beneficiary, setBeneficiary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadData(id as string);
    }
  }, [id]);

  const loadData = async (beneficiaryId: string) => {
    setLoading(true);
    try {
      const data = await getMany({ where: { id: beneficiaryId } });
      if (Array.isArray(data) && data.length > 0) {
        setBeneficiary(data[0]);
      }
    } catch (error) {
      console.error("Error loading beneficiary", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 transition-all duration-700 ease-in-out">
      <div className="flex justify-between items-center border-b pb-4">
        <div className="flex items-center gap-4">
          <ZnButton variant="ghost" size="icon" onClick={() => router.push("/dashboard/beneficiaries")}>
            <ArrowLeft className="h-5 w-5" />
          </ZnButton>
          <ZnText variant="title" weight="bold" className="text-primary text-2xl tracking-tight">
            Vista de Beneficiario
          </ZnText>
        </div>
      </div>
      
      <div className="bg-background rounded-3xl border shadow-lg p-8">
        {loading ? (
          <div className="flex justify-center p-8"><ZnText>Cargando datos...</ZnText></div>
        ) : beneficiary ? (
          <BeneficiaryViewer data={beneficiary} />
        ) : (
          <div className="flex justify-center p-8"><ZnText>Beneficiario no encontrado</ZnText></div>
        )}
      </div>
    </div>
  );
}
