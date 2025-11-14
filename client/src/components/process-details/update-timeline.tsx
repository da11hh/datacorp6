import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import type { BigdatacorpUpdate } from "@shared/schema";

interface UpdateTimelineProps {
  updates: BigdatacorpUpdate[];
}

export function UpdateTimeline({ updates }: UpdateTimelineProps) {
  if (!updates || updates.length === 0) {
    return (
      <div className="text-sm text-muted-foreground italic py-2">
        Nenhuma movimentação registrada
      </div>
    );
  }

  const sortedUpdates = [...updates].sort((a, b) => {
    const dateA = new Date(a.Date || a.PublicationDate || 0);
    const dateB = new Date(b.Date || b.PublicationDate || 0);
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="space-y-2">
      {sortedUpdates.map((update, idx) => {
        return (
          <Card key={idx} className="p-3">
            <div className="flex gap-3">
              <div className="mt-0.5">
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  {update.Date && (
                    <Badge variant="outline" className="text-xs">
                      Data: {new Date(update.Date).toLocaleDateString("pt-BR")}
                    </Badge>
                  )}
                  {update.PublicationDate && (
                    <Badge variant="outline" className="text-xs">
                      Publicação: {new Date(update.PublicationDate).toLocaleDateString("pt-BR")}
                    </Badge>
                  )}
                  {update.CaptureDate && (
                    <span className="text-xs text-muted-foreground">
                      Capturado: {new Date(update.CaptureDate).toLocaleDateString("pt-BR")}
                    </span>
                  )}
                </div>
                {update.Description && (
                  <div className="text-sm whitespace-pre-wrap">
                    <span className="font-medium text-muted-foreground">Descrição:</span> {update.Description}
                  </div>
                )}
                {update.Content && (
                  <div className="text-sm text-muted-foreground whitespace-pre-wrap">
                    <span className="font-medium">Conteúdo:</span> {update.Content}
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
