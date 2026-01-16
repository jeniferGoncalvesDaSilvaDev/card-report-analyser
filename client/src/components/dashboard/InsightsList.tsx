import { AlertCircle, CheckCircle2, Lightbulb, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface Insight {
  type: "insight" | "warning" | "opportunity" | "recommendation";
  message: string;
}

export function InsightsList({ insights }: { insights: Insight[] }) {
  if (!insights.length) return null;

  const getIcon = (type: Insight["type"]) => {
    switch (type) {
      case "warning": return AlertCircle;
      case "opportunity": return ArrowUpRight;
      case "recommendation": return CheckCircle2;
      default: return Lightbulb;
    }
  };

  const getColors = (type: Insight["type"]) => {
    switch (type) {
      case "warning": 
        return "bg-amber-50 border-amber-100 text-amber-900 icon-amber-600";
      case "opportunity": 
        return "bg-emerald-50 border-emerald-100 text-emerald-900 icon-emerald-600";
      case "recommendation": 
        return "bg-blue-50 border-blue-100 text-blue-900 icon-blue-600";
      default: 
        return "bg-indigo-50 border-indigo-100 text-indigo-900 icon-indigo-600";
    }
  };

  const getTypeLabel = (type: Insight["type"]) => {
    switch (type) {
      case "warning": return "Attention Needed";
      case "opportunity": return "Growth Opportunity";
      case "recommendation": return "Action Item";
      default: return "Key Insight";
    }
  };

  return (
    <div className="space-y-4">
      {insights.map((insight, idx) => {
        const Icon = getIcon(insight.type);
        const colors = getColors(insight.type);
        
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
              "flex items-start gap-4 p-4 rounded-xl border transition-all hover:shadow-sm",
              colors
            )}
          >
            <div className={cn(
              "p-2 rounded-lg bg-white/50 shrink-0",
              // Extract icon color from string hack or just use inline
            )}>
              <Icon className="h-5 w-5 opacity-90" />
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-1 opacity-90">
                {getTypeLabel(insight.type)}
              </h4>
              <p className="text-sm opacity-80 leading-relaxed">
                {insight.message}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
