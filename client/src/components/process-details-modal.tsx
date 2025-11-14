import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { StatusBadge } from "@/components/status-badge";
import { PartyList } from "@/components/process-details/party-list";
import { UpdateTimeline } from "@/components/process-details/update-timeline";
import { DecisionList } from "@/components/process-details/decision-list";
import { PetitionList } from "@/components/process-details/petition-list";
import { Calendar, Gavel, FileText, Code, TrendingUp, Clock, MapPin, User2, Scale, FileStack } from "lucide-react";
import type { DatacorpCheck } from "@shared/schema";

interface ProcessDetailsModalProps {
  check: DatacorpCheck | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProcessDetailsModal({ check, open, onOpenChange }: ProcessDetailsModalProps) {
  if (!check) return null;

  const payload = check.payload as any;
  const result = payload?.Result?.[0]?.Processes || {};
  const lawsuits = result.Lawsuits || [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh]" data-testid="modal-process-details">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Gavel className="h-5 w-5" />
            Detalhes da Consulta
          </DialogTitle>
          <DialogDescription>
            Análise completa de processos judiciais e risco jurídico
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="summary" className="w-full">
          <TabsList className="grid w-full grid-cols-3" data-testid="modal-tabs">
            <TabsTrigger value="summary" data-testid="tab-summary" aria-label="Ver resumo da consulta">
              <FileText className="h-4 w-4 mr-2" />
              Resumo
            </TabsTrigger>
            <TabsTrigger value="processes" data-testid="tab-processes" aria-label="Ver lista de processos">
              <Gavel className="h-4 w-4 mr-2" />
              Processos
            </TabsTrigger>
            <TabsTrigger value="raw" data-testid="tab-raw" aria-label="Ver dados brutos JSON">
              <Code className="h-4 w-4 mr-2" />
              Dados Brutos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Status</div>
                <div data-testid="modal-status">
                  <StatusBadge status={check?.status || 'pending'} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Score de Risco</div>
                <div className="flex items-baseline gap-2" data-testid="modal-risk-score">
                  <span className="text-3xl font-bold">{Number(check?.riskScore || 0).toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">/ 10</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Total de Processos</div>
                <div className="text-2xl font-semibold" data-testid="modal-total-lawsuits">{result.TotalLawsuits || 0}</div>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Data da Consulta</div>
                <div className="flex items-center gap-2 text-sm" data-testid="modal-consult-date">
                  <Calendar className="h-4 w-4" />
                  {check?.consultedAt ? new Date(check.consultedAt).toLocaleString("pt-BR") : 'N/A'}
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <div className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Análise Temporal
              </div>
              <div className="grid grid-cols-4 gap-3">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">Últimos 30 dias</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{result.Last30DaysLawsuits ?? 0}</div>
                    <p className="text-xs text-muted-foreground mt-1">processos</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">Últimos 90 dias</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{result.Last90DaysLawsuits ?? 0}</div>
                    <p className="text-xs text-muted-foreground mt-1">processos</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">Últimos 180 dias</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{result.Last180DaysLawsuits ?? 0}</div>
                    <p className="text-xs text-muted-foreground mt-1">processos</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">Último ano</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{result.Last365DaysLawsuits ?? 0}</div>
                    <p className="text-xs text-muted-foreground mt-1">processos</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Como Autor</div>
                <div className="text-xl font-semibold text-primary">
                  {result.TotalLawsuitsAsAuthor || 0}
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Como Réu</div>
                <div className="text-xl font-semibold text-destructive">
                  {result.TotalLawsuitsAsDefendant || 0}
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Outros Polos</div>
                <div className="text-xl font-semibold text-muted-foreground">
                  {result.TotalLawsuitsAsOther || 0}
                </div>
              </div>
            </div>

            {(result.FirstLawsuitDate || result.LastLawsuitDate) && (
              <>
                <Separator />
                <div className="grid grid-cols-2 gap-4">
                  {result.FirstLawsuitDate && (
                    <div className="space-y-2">
                      <div className="text-xs font-medium text-muted-foreground">Primeiro Processo</div>
                      <div className="text-sm">{new Date(result.FirstLawsuitDate).toLocaleDateString("pt-BR")}</div>
                    </div>
                  )}
                  {result.LastLawsuitDate && (
                    <div className="space-y-2">
                      <div className="text-xs font-medium text-muted-foreground">Último Processo</div>
                      <div className="text-sm">{new Date(result.LastLawsuitDate).toLocaleDateString("pt-BR")}</div>
                    </div>
                  )}
                </div>
              </>
            )}

            <div className="rounded-lg bg-muted/50 p-4">
              <div className="text-xs font-medium text-muted-foreground mb-2">Informações Técnicas</div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>ID da Consulta:</span>
                  <code className="bg-background px-2 py-0.5 rounded">{check?.id?.substring(0, 8) || 'N/A'}...</code>
                </div>
                <div className="flex justify-between">
                  <span>Fonte:</span>
                  <Badge variant="outline" className="text-xs">{check?.source || 'N/A'}</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Custo da API:</span>
                  <span className="font-mono">R$ {Number(check?.apiCost || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Expira em:</span>
                  <span>{check?.expiresAt ? new Date(check.expiresAt).toLocaleDateString("pt-BR") : 'N/A'}</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 p-4">
              <div className="text-xs font-medium text-blue-900 dark:text-blue-100 mb-2 flex items-center gap-2">
                <Code className="h-3.5 w-3.5" />
                Metadados da API Bigdatacorp
              </div>
              <div className="space-y-1 text-xs">
                {payload?.Result?.[0]?.MatchKeys && (
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Chaves de Correspondência:</span>
                    <code className="bg-background px-2 py-0.5 rounded text-[10px] break-all max-w-[200px] text-right">
                      {JSON.stringify(payload.Result[0].MatchKeys)}
                    </code>
                  </div>
                )}
                {payload?.QueryId && (
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Query ID:</span>
                    <code className="bg-background px-2 py-0.5 rounded text-[10px] break-all max-w-[200px] text-right">
                      {payload.QueryId}
                    </code>
                  </div>
                )}
                {payload?.ElapsedMilliseconds !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tempo de Resposta:</span>
                    <span className="font-mono font-semibold text-blue-700 dark:text-blue-300">
                      {payload.ElapsedMilliseconds < 1000 
                        ? `${payload.ElapsedMilliseconds}ms` 
                        : `${(payload.ElapsedMilliseconds / 1000).toFixed(2)}s`}
                    </span>
                  </div>
                )}
                {payload?.QueryDate && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Data da Query API:</span>
                    <span className="font-mono text-[10px]">
                      {new Date(payload.QueryDate).toLocaleString("pt-BR")}
                    </span>
                  </div>
                )}
                {payload?.Status?.processes?.[0]?.Code !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status Code:</span>
                    <Badge 
                      variant={payload.Status.processes[0].Code === 0 ? "default" : "destructive"} 
                      className="text-xs font-mono"
                    >
                      {payload.Status.processes[0].Code}
                    </Badge>
                  </div>
                )}
                {payload?.Status?.processes?.[0]?.Message && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status Message:</span>
                    <span className="font-medium text-[10px]">
                      {payload.Status.processes[0].Message}
                    </span>
                  </div>
                )}
                {payload?.Evidences && Object.keys(payload.Evidences).length > 0 && (
                  <div className="flex flex-col gap-1 mt-2 pt-2 border-t border-blue-200 dark:border-blue-800">
                    <span className="text-muted-foreground font-medium">Evidências:</span>
                    <pre className="text-[9px] bg-background/50 p-2 rounded overflow-x-auto max-h-20">
                      {JSON.stringify(payload.Evidences, null, 2)}
                    </pre>
                  </div>
                )}
                {(!payload?.QueryId && !payload?.ElapsedMilliseconds && !payload?.QueryDate) && (
                  <div className="text-xs text-muted-foreground italic">
                    Metadados da API não disponíveis nesta consulta
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="processes">
            <ScrollArea className="h-[500px] pr-4">
              {lawsuits.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Gavel className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="font-semibold mb-2">Nenhum processo encontrado</h3>
                  <p className="text-sm text-muted-foreground">
                    Este CPF não possui processos judiciais registrados na base Bigdatacorp
                  </p>
                </div>
              ) : (
                <Accordion type="single" collapsible className="space-y-2">
                  {lawsuits.map((lawsuit: any, index: number) => {
                    const processNumber = lawsuit.Number || lawsuit.ProcessNumber || `Processo ${index + 1}`;
                    const accordionValue = `process-${index}`;
                    
                    return (
                      <AccordionItem 
                        key={index} 
                        value={accordionValue}
                        className="rounded-lg border bg-card"
                      >
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center justify-between w-full pr-4">
                            <div className="flex items-center gap-3 flex-1">
                              <Gavel className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                              <div className="text-left flex-1 min-w-0">
                                <div className="font-medium text-sm">{processNumber}</div>
                                <div className="flex gap-2 mt-1 flex-wrap">
                                  {lawsuit.CourtType && (
                                    <Badge variant="outline" className="text-xs">{lawsuit.CourtType}</Badge>
                                  )}
                                  {lawsuit.Type && (
                                    <Badge variant="secondary" className="text-xs">{lawsuit.Type}</Badge>
                                  )}
                                  {lawsuit.Status && (
                                    <Badge 
                                      variant={lawsuit.Status.toLowerCase().includes("ativo") ? "default" : "secondary"}
                                      className="text-xs"
                                    >
                                      {lawsuit.Status}
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex gap-3 mt-2 text-xs text-muted-foreground flex-wrap">
                                  {(lawsuit.Court || lawsuit.CourtName) && (
                                    <div className="flex items-center gap-1">
                                      <Scale className="h-3 w-3" />
                                      <span className="truncate max-w-[180px]">{lawsuit.Court || lawsuit.CourtName}</span>
                                    </div>
                                  )}
                                  {lawsuit.State && (
                                    <div className="flex items-center gap-1">
                                      <MapPin className="h-3 w-3" />
                                      <span>{lawsuit.State}</span>
                                    </div>
                                  )}
                                  {lawsuit.Judge && (
                                    <div className="flex items-center gap-1">
                                      <User2 className="h-3 w-3" />
                                      <span className="truncate max-w-[150px]">{lawsuit.Judge}</span>
                                    </div>
                                  )}
                                  {lawsuit.JudgingBody && (
                                    <div className="flex items-center gap-1">
                                      <Scale className="h-3 w-3" />
                                      <span className="truncate max-w-[150px]">{lawsuit.JudgingBody}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <div className="space-y-4 pt-2">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              {lawsuit.Judge && (
                                <div className="flex items-start gap-2">
                                  <User2 className="h-4 w-4 text-muted-foreground mt-0.5" />
                                  <div>
                                    <span className="text-muted-foreground text-xs">Juiz</span>
                                    <div className="font-medium">{lawsuit.Judge}</div>
                                  </div>
                                </div>
                              )}
                              {(lawsuit.Court || lawsuit.CourtName) && (
                                <div className="flex items-start gap-2">
                                  <Scale className="h-4 w-4 text-muted-foreground mt-0.5" />
                                  <div>
                                    <span className="text-muted-foreground text-xs">Tribunal</span>
                                    <div className="font-medium">{lawsuit.Court || lawsuit.CourtName}</div>
                                  </div>
                                </div>
                              )}
                              {lawsuit.State && (
                                <div className="flex items-start gap-2">
                                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                                  <div>
                                    <span className="text-muted-foreground text-xs">Estado</span>
                                    <div className="font-medium">{lawsuit.State}</div>
                                  </div>
                                </div>
                              )}
                              {lawsuit.CourtDistrict && (
                                <div className="flex items-start gap-2">
                                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                                  <div>
                                    <span className="text-muted-foreground text-xs">Comarca</span>
                                    <div className="font-medium">{lawsuit.CourtDistrict}</div>
                                  </div>
                                </div>
                              )}
                              {lawsuit.CourtLevel !== undefined && (
                                <div className="flex items-start gap-2">
                                  <FileStack className="h-4 w-4 text-muted-foreground mt-0.5" />
                                  <div>
                                    <span className="text-muted-foreground text-xs">Instância</span>
                                    <div className="font-medium">{lawsuit.CourtLevel}ª Instância</div>
                                  </div>
                                </div>
                              )}
                              {lawsuit.JudgingBody && (
                                <div className="flex items-start gap-2 col-span-2">
                                  <Scale className="h-4 w-4 text-muted-foreground mt-0.5" />
                                  <div>
                                    <span className="text-muted-foreground text-xs">Órgão Julgador</span>
                                    <div className="font-medium">{lawsuit.JudgingBody}</div>
                                  </div>
                                </div>
                              )}
                              {lawsuit.CourtSection && (
                                <div className="flex items-start gap-2">
                                  <FileStack className="h-4 w-4 text-muted-foreground mt-0.5" />
                                  <div>
                                    <span className="text-muted-foreground text-xs">Seção</span>
                                    <div className="font-medium">{lawsuit.CourtSection}</div>
                                  </div>
                                </div>
                              )}
                              {lawsuit.Class && (
                                <div className="flex items-start gap-2">
                                  <FileText className="h-4 w-4 text-muted-foreground mt-0.5" />
                                  <div>
                                    <span className="text-muted-foreground text-xs">Classe</span>
                                    <div className="font-medium">{lawsuit.Class}</div>
                                  </div>
                                </div>
                              )}
                              {lawsuit.Area && (
                                <div className="flex items-start gap-2">
                                  <Scale className="h-4 w-4 text-muted-foreground mt-0.5" />
                                  <div>
                                    <span className="text-muted-foreground text-xs">Área</span>
                                    <div className="font-medium">{lawsuit.Area}</div>
                                  </div>
                                </div>
                              )}
                              {lawsuit.Instance && (
                                <div className="flex items-start gap-2">
                                  <FileStack className="h-4 w-4 text-muted-foreground mt-0.5" />
                                  <div>
                                    <span className="text-muted-foreground text-xs">Instância (Alt)</span>
                                    <div className="font-medium">{lawsuit.Instance}</div>
                                  </div>
                                </div>
                              )}
                            </div>

                            <Separator />

                            <div className="grid grid-cols-3 gap-4 text-sm">
                              {lawsuit.LawSuitAge !== undefined && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Idade do Processo</span>
                                  <div className="font-medium text-base">{lawsuit.LawSuitAge} dias</div>
                                </div>
                              )}
                              {lawsuit.NumberOfParties !== undefined && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Partes</span>
                                  <div className="font-medium text-base">{lawsuit.NumberOfParties}</div>
                                </div>
                              )}
                              {lawsuit.NumberOfUpdates !== undefined && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Movimentações</span>
                                  <div className="font-medium text-base">{lawsuit.NumberOfUpdates}</div>
                                </div>
                              )}
                              {lawsuit.NumberOfPages !== undefined && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Páginas</span>
                                  <div className="font-medium text-base">{lawsuit.NumberOfPages}</div>
                                </div>
                              )}
                              {lawsuit.NumberOfVolumes !== undefined && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Volumes</span>
                                  <div className="font-medium text-base">{lawsuit.NumberOfVolumes}</div>
                                </div>
                              )}
                              {lawsuit.AverageNumberOfUpdatesPerMonth !== undefined && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Média Mov./Mês</span>
                                  <div className="font-medium text-base">{lawsuit.AverageNumberOfUpdatesPerMonth.toFixed(2)}</div>
                                </div>
                              )}
                            </div>

                            <Separator />

                            <div className="grid grid-cols-2 gap-4 text-sm">
                              {lawsuit.Value && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Valor da Causa</span>
                                  <div className="font-medium">R$ {lawsuit.Value.toLocaleString("pt-BR")}</div>
                                </div>
                              )}
                              {lawsuit.LastMovementDate && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Última Movimentação</span>
                                  <div className="font-medium">
                                    {new Date(lawsuit.LastMovementDate).toLocaleDateString("pt-BR")}
                                  </div>
                                </div>
                              )}
                              {lawsuit.LastUpdate && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Última Atualização</span>
                                  <div className="font-medium">
                                    {new Date(lawsuit.LastUpdate).toLocaleDateString("pt-BR")}
                                  </div>
                                </div>
                              )}
                              {lawsuit.CaptureDate && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Data de Captura</span>
                                  <div className="font-medium">
                                    {new Date(lawsuit.CaptureDate).toLocaleDateString("pt-BR")}
                                  </div>
                                </div>
                              )}
                              {lawsuit.PublicationDate && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Data de Publicação</span>
                                  <div className="font-medium">
                                    {new Date(lawsuit.PublicationDate).toLocaleDateString("pt-BR")}
                                  </div>
                                </div>
                              )}
                              {lawsuit.NoticeDate && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Data de Notificação</span>
                                  <div className="font-medium">
                                    {new Date(lawsuit.NoticeDate).toLocaleDateString("pt-BR")}
                                  </div>
                                </div>
                              )}
                              {lawsuit.RedistributionDate && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Data de Redistribuição</span>
                                  <div className="font-medium">
                                    {new Date(lawsuit.RedistributionDate).toLocaleDateString("pt-BR")}
                                  </div>
                                </div>
                              )}
                              {lawsuit.ResJudicataDate && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Trânsito em Julgado</span>
                                  <div className="font-medium">
                                    {new Date(lawsuit.ResJudicataDate).toLocaleDateString("pt-BR")}
                                  </div>
                                </div>
                              )}
                              {lawsuit.CloseDate && (
                                <div>
                                  <span className="text-muted-foreground text-xs">Data de Encerramento</span>
                                  <div className="font-medium">
                                    {new Date(lawsuit.CloseDate).toLocaleDateString("pt-BR")}
                                  </div>
                                </div>
                              )}
                            </div>

                            {(lawsuit.Subject || lawsuit.MainSubject || lawsuit.InferredCNJSubjectName || lawsuit.SubjectCodes || lawsuit.InferredCNJProcedureTypeName) && (
                              <>
                                <Separator />
                                <div>
                                  <span className="text-muted-foreground text-xs">Assunto</span>
                                  <div className="font-medium text-sm mt-1">
                                    {lawsuit.Subject || lawsuit.MainSubject || lawsuit.InferredCNJSubjectName}
                                  </div>
                                  {lawsuit.InferredBroadCNJSubjectName && (
                                    <div className="text-xs text-muted-foreground mt-1">
                                      Categoria: {lawsuit.InferredBroadCNJSubjectName}
                                    </div>
                                  )}
                                  {lawsuit.InferredCNJProcedureTypeName && (
                                    <div className="text-xs text-muted-foreground mt-1">
                                      Tipo de Procedimento: {lawsuit.InferredCNJProcedureTypeName}
                                    </div>
                                  )}
                                  {lawsuit.SubjectCodes && lawsuit.SubjectCodes.length > 0 && (
                                    <div className="mt-2">
                                      <span className="text-xs text-muted-foreground">Códigos de Assunto:</span>
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {lawsuit.SubjectCodes.map((code: string, idx: number) => (
                                          <Badge key={idx} variant="outline" className="text-xs">
                                            {code}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </>
                            )}

                            {lawsuit.Parties && lawsuit.Parties.length > 0 && (
                              <>
                                <Separator />
                                <div>
                                  <div className="text-sm font-medium mb-3 flex items-center gap-2">
                                    <User2 className="h-4 w-4" />
                                    Partes do Processo ({lawsuit.Parties.length})
                                  </div>
                                  <ScrollArea className="max-h-60">
                                    <PartyList parties={lawsuit.Parties} />
                                  </ScrollArea>
                                </div>
                              </>
                            )}

                            {lawsuit.Updates && lawsuit.Updates.length > 0 && (
                              <>
                                <Separator />
                                <div>
                                  <div className="text-sm font-medium mb-3 flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    Movimentações ({lawsuit.Updates.length})
                                  </div>
                                  <ScrollArea className="max-h-60">
                                    <UpdateTimeline updates={lawsuit.Updates} />
                                  </ScrollArea>
                                </div>
                              </>
                            )}

                            {lawsuit.Decisions && lawsuit.Decisions.length > 0 && (
                              <>
                                <Separator />
                                <div>
                                  <div className="text-sm font-medium mb-3 flex items-center gap-2">
                                    <Scale className="h-4 w-4" />
                                    Decisões Judiciais ({lawsuit.Decisions.length})
                                  </div>
                                  <ScrollArea className="max-h-60">
                                    <DecisionList decisions={lawsuit.Decisions} />
                                  </ScrollArea>
                                </div>
                              </>
                            )}

                            {lawsuit.Petitions && lawsuit.Petitions.length > 0 && (
                              <>
                                <Separator />
                                <div>
                                  <div className="text-sm font-medium mb-3 flex items-center gap-2">
                                    <FileText className="h-4 w-4" />
                                    Petições ({lawsuit.Petitions.length})
                                  </div>
                                  <ScrollArea className="max-h-60">
                                    <PetitionList petitions={lawsuit.Petitions} />
                                  </ScrollArea>
                                </div>
                              </>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="raw">
            <ScrollArea className="h-[400px]">
              <pre className="text-xs font-mono bg-muted/50 p-4 rounded-lg overflow-x-auto">
                {JSON.stringify(payload, null, 2)}
              </pre>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
