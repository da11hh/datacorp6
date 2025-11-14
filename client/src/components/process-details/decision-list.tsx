import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Scale } from "lucide-react";
import type { BigdatacorpDecision } from "@shared/schema";

interface DecisionListProps {
  decisions: BigdatacorpDecision[];
}

export function DecisionList({ decisions }: DecisionListProps) {
  if (!decisions || decisions.length === 0) {
    return (
      <div className="text-sm text-muted-foreground italic py-2">
        Nenhuma decisão registrada
      </div>
    );
  }

  const sortedDecisions = [...decisions].sort((a, b) => {
    const dateA = new Date(a.Date || 0);
    const dateB = new Date(b.Date || 0);
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="space-y-2">
      {sortedDecisions.map((decision, idx) => {
        return (
          <Card key={idx} className="p-3 bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900">
            <div className="flex gap-3">
              <div className="mt-0.5">
                <Scale className="h-4 w-4 text-amber-600 dark:text-amber-500" />
              </div>
              <div className="flex-1 space-y-1">
                {decision.Date && (
                  <Badge variant="outline" className="text-xs border-amber-300 dark:border-amber-800">
                    {new Date(decision.Date).toLocaleDateString("pt-BR")}
                  </Badge>
                )}
                {decision.Description && (
                  <div className="text-sm whitespace-pre-wrap mt-2">
                    <span className="font-medium text-muted-foreground">Descrição:</span> {decision.Description}
                  </div>
                )}
                {decision.Content && (
                  <div className="text-sm whitespace-pre-wrap mt-2">
                    <span className="font-medium text-muted-foreground">Conteúdo:</span> {decision.Content}
                  </div>
                )}
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
