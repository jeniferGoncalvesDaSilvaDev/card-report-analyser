import { useReports } from "@/hooks/use-reports";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Calendar, FileText, ArrowRight, DollarSign } from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";

export default function History() {
  const { data: reports, isLoading } = useReports();

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <Sidebar />
      
      <main className="flex-1 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-display font-bold text-slate-900">
            Report History
          </h1>
          <p className="text-slate-500 mt-1">
            View past analyses and performance trends.
          </p>
        </header>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          </div>
        ) : !reports?.length ? (
          <Card className="p-12 text-center shadow-soft border-slate-100">
            <div className="h-16 w-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No Reports Yet</h3>
            <p className="text-slate-500 mb-6">Start by analyzing your first credit card report.</p>
            <Link href="/">
              <Button>Analyze Report</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {reports.map((report) => {
              // Safely access the analysis jsonb
              const analysis = report.analysis as any;
              
              return (
                <Card 
                  key={report.id} 
                  className="p-6 shadow-sm hover:shadow-md transition-shadow border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{report.fileName}</h3>
                      <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {report.createdAt ? format(new Date(report.createdAt), 'MMM dd, yyyy') : 'Unknown'}
                        </span>
                        {analysis?.stats && (
                          <span className="flex items-center gap-1 font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full">
                            <DollarSign className="h-3 w-3" />
                            {analysis.stats.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    {analysis?.stats && (
                      <div className="hidden md:block text-right">
                        <p className="text-xs text-slate-500 uppercase font-medium">Ticket Average</p>
                        <p className="font-bold text-slate-900">
                          R$ {analysis.stats.ticketMedio.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                    )}
                    
                    <Link href={`/report/${report.id}`}>
                      <Button variant="outline" className="group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                        View Details
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
