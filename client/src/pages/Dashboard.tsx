import { useState } from "react";
import { useAnalyzeReport } from "@/hooks/use-reports";
import { UploadZone } from "@/components/dashboard/UploadZone";
import { StatCard } from "@/components/dashboard/StatCard";
import { InsightsList } from "@/components/dashboard/InsightsList";
import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { 
  DollarSign, 
  Receipt, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  FileText,
  RefreshCcw
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import type { AnalysisResult } from "@shared/schema";

// Default colors for charts
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const analyzeMutation = useAnalyzeReport();

  const handleFileSelect = (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    
    analyzeMutation.mutate(formData, {
      onSuccess: (data) => {
        // Safe casting since we know the response structure
        if (data.analysis) {
          setAnalysis(data.analysis as AnalysisResult);
        }
      }
    });
  };

  const resetAnalysis = () => {
    setAnalysis(null);
  };

  const chartData = analysis ? [
    { name: 'Debit', value: analysis.data.debitoCount },
    { name: 'Credit', value: analysis.data.creditoCount },
  ] : [];

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <Sidebar />
      
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900">
              {analysis ? "Analysis Results" : "New Analysis"}
            </h1>
            <p className="text-slate-500 mt-1">
              {analysis 
                ? `Report processed on ${new Date().toLocaleDateString()}`
                : "Upload a report to generate insights"
              }
            </p>
          </div>
          
          {analysis && (
            <Button onClick={resetAnalysis} variant="outline" className="gap-2">
              <RefreshCcw className="h-4 w-4" />
              Analyze Another
            </Button>
          )}
        </header>

        <AnimatePresence mode="wait">
          {!analysis ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto mt-12"
            >
              <UploadZone 
                onFileSelect={handleFileSelect} 
                isAnalyzing={analyzeMutation.isPending} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              {/* Key Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  label="Total Revenue"
                  value={`R$ ${analysis.stats.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                  icon={DollarSign}
                  delay={0}
                  className="border-blue-100 bg-blue-50/30"
                />
                <StatCard
                  label="Average Ticket"
                  value={`R$ ${analysis.stats.ticketMedio.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                  subtext={`${analysis.stats.quantidade} transactions`}
                  icon={Receipt}
                  delay={0.1}
                />
                <StatCard
                  label="Highest Sale"
                  value={`R$ ${analysis.stats.maximo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                  icon={TrendingUp}
                  delay={0.2}
                />
                <StatCard
                  label="Lowest Sale"
                  value={`R$ ${analysis.stats.minimo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                  icon={TrendingDown}
                  delay={0.3}
                />
              </div>

              {/* Charts & Insights Split */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Chart & Raw Data */}
                <div className="space-y-8">
                  <Card className="shadow-soft border-slate-100">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <PieChart className="h-5 w-5 text-primary" />
                        Transaction Types
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={chartData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <RechartsTooltip />
                            <Legend verticalAlign="bottom" height={36} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-4 text-center">
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <p className="text-xs text-slate-500 font-medium uppercase">Debit</p>
                          <p className="text-xl font-bold text-slate-900">{analysis.data.debitoCount}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <p className="text-xs text-slate-500 font-medium uppercase">Credit</p>
                          <p className="text-xl font-bold text-slate-900">{analysis.data.creditoCount}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <h4 className="flex items-center gap-2 font-semibold text-slate-900 mb-2">
                      <FileText className="h-4 w-4" />
                      Data Validity
                    </h4>
                    <p className="text-sm text-slate-600 mb-4">
                      Based on {analysis.stats.quantidade} transactions extracted from the image.
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Median Value</span>
                        <span className="font-mono font-medium">R$ {analysis.stats.mediana.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Std Deviation</span>
                        <span className="font-mono font-medium">R$ {analysis.stats.desvioPadrao.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Insights & Recommendations */}
                <div className="lg:col-span-2 space-y-8">
                  <Card className="shadow-soft border-slate-100 h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-primary" />
                        Financial Insights
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <InsightsList insights={analysis.insights} />
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
