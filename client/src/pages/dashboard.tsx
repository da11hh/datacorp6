import { useState } from "react";
import { CpfForm } from "@/components/cpf-form";
import { ProcessDetailsModal } from "@/components/process-details-modal";
import type { DatacorpCheck } from "@shared/schema";

export default function DashboardPage() {
  const [selectedCheck, setSelectedCheck] = useState<DatacorpCheck | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmitCpf = async (cpf: string) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/compliance/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cpf }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Erro ao consultar CPF");
      }

      const result = await response.json();
      
      if (result) {
        setSelectedCheck(result);
        setIsModalOpen(true);
      }
    } catch (error) {
      console.error("Erro ao consultar CPF:", error);
      alert(error instanceof Error ? error.message : "Erro ao processar consulta");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight" data-testid="page-title">Nova Consulta CPF</h1>
          <p className="text-muted-foreground">
            Consulte processos judiciais via Bigdatacorp com cache inteligente
          </p>
        </div>

        {/* CPF Form */}
        <CpfForm onSubmit={handleSubmitCpf} isLoading={isLoading} />
      </div>

      {/* Process Details Modal */}
      <ProcessDetailsModal
        check={selectedCheck}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
}
