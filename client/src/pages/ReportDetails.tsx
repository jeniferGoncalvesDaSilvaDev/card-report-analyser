import { useRoute } from "wouter";
import { useReport } from "@/hooks/use-reports";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft, Download } from "lucide-react";
import { Link } from "wouter";
import { StatCard } from "@/components/dashboard/StatCard";
import { InsightsList } from "@/components/dashboard/InsightsList";
import { DollarSign, Receipt, TrendingUp, TrendingDown } from "lucide-react";
import { format } from "date-fns";
import type { AnalysisResult } from "@shared/schema";

export default function ReportDetails() {
  const [, params] = useRoute("/report/:id");
  const id = params ? parseInt(params.id) : null;
  const { data: report, isLoading } = useReport(id);

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-slate-50/50">
        <Sidebar />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
        </main>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex min-h-screen bg-slate-50/50">
        <Sidebar />
        <main className="flex-1 flex items-center justify-center flex-col gap-4">
          <h2 className="text-2xl font-bold">Report not found</h2>
          <Link href="/history">
            <Button>Go Back</Button>
          </Link>
        </main>
      </div>
    );
  }

  const analysis = report.analysis as AnalysisResult;

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <Sidebar />
      
      <main className="flex-1 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/history">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-display font-bold text-slate-900">
                {report.fileName}
              </h1>
              <p className="text-slate-500 text-sm">
                Analyzed on {report.createdAt ? format(new Date(report.createdAt), 'PPpp') : 'Unknown'}
              </p>
            </div>
          </div>

          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
        </header>

        {analysis && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                label="Total Revenue"
                value={`R$ ${analysis.stats.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                icon={DollarSign}
                className="border-blue-100 bg-blue-50/30"
              />
              <StatCard
                label="Average Ticket"
                value={`R$ ${analysis.stats.ticketMedio.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                subtext={`${analysis.stats.quantidade} transactions`}
                icon={Receipt}
              />
              <StatCard
                label="Highest Sale"
                value={`R$ ${analysis.stats.maximo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                icon={TrendingUp}
              />
              <StatCard
                label="Lowest Sale"
                value={`R$ ${analysis.stats.minimo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                icon={TrendingDown}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2 shadow-soft border-slate-100">
                <CardHeader>
                  <CardTitle>Insights & Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <InsightsList insights={analysis.insights} />
                </CardContent>
              </Card>

              <Card className="shadow-soft border-slate-100">
                <CardHeader>
                  <CardTitle>Raw Text Data</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-50 p-4 rounded-lg font-mono text-xs text-slate-600 whitespace-pre-wrap h-[400px] overflow-y-auto border border-slate-200">
                    {report.rawText || "No raw text available."}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
