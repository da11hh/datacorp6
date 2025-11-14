import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { User } from "lucide-react";
import type { BigdatacorpParty } from "@shared/schema";

interface PartyListProps {
  parties: BigdatacorpParty[];
}

export function PartyList({ parties }: PartyListProps) {
  if (!parties || parties.length === 0) {
    return (
      <div className="text-sm text-muted-foreground italic py-2">
        Nenhuma parte identificada
      </div>
    );
  }

  const getPolarityColor = (polarity?: string) => {
    if (!polarity) return "secondary";
    const p = polarity.toLowerCase();
    if (p.includes("ativo")) return "default";
    if (p.includes("passivo")) return "destructive";
    return "secondary";
  };

  return (
    <div className="space-y-2">
      {parties.map((party, idx) => (
        <Card key={idx} className="p-3">
          <div className="flex items-start gap-3">
            <div className="mt-0.5">
              <User className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="font-medium text-sm">
                {party.Name || "Nome não informado"}
              </div>
              <div className="flex flex-wrap gap-2 items-center">
                {party.Type && (
                  <Badge variant="outline" className="text-xs">
                    {party.Type}
                  </Badge>
                )}
                {party.Polarity && (
                  <Badge variant={getPolarityColor(party.Polarity)} className="text-xs">
                    {party.Polarity}
                  </Badge>
                )}
                {party.Document && (
                  <span className="text-xs text-muted-foreground">
                    Doc: {party.Document}
                  </span>
                )}
                {party.OAB && (
                  <span className="text-xs text-muted-foreground">
                    OAB: {party.OAB}{party.OABState ? `/${party.OABState}` : ""}
                  </span>
                )}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
