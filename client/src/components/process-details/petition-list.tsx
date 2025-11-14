import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";
import type { BigdatacorpPetition } from "@shared/schema";

interface PetitionListProps {
  petitions: BigdatacorpPetition[];
}

export function PetitionList({ petitions }: PetitionListProps) {
  if (!petitions || petitions.length === 0) {
    return (
      <div className="text-sm text-muted-foreground italic py-2">
        Nenhuma petição registrada
      </div>
    );
  }

  const sortedPetitions = [...petitions].sort((a, b) => {
    const dateA = new Date(a.Date || 0);
    const dateB = new Date(b.Date || 0);
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="space-y-2">
      {sortedPetitions.map((petition, idx) => (
        <Card key={idx} className="p-3">
          <div className="flex gap-3">
            <div className="mt-0.5">
              <FileText className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                {petition.Date && (
                  <Badge variant="outline" className="text-xs">
                    {new Date(petition.Date).toLocaleDateString("pt-BR")}
                  </Badge>
                )}
                {petition.Type && (
                  <Badge variant="secondary" className="text-xs">
                    {petition.Type}
                  </Badge>
                )}
              </div>
              {petition.Content && (
                <div className="text-sm text-muted-foreground whitespace-pre-wrap mt-2">
                  {petition.Content}
                </div>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
