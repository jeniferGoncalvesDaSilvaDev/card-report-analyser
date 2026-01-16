import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  delay?: number;
  className?: string;
}

export function StatCard({ 
  label, 
  value, 
  subtext, 
  icon: Icon, 
  trend,
  delay = 0,
  className 
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className={cn(
        "p-6 shadow-soft hover:shadow-lg transition-all duration-300 border-slate-100 bg-white relative overflow-hidden group",
        className
      )}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
            <h3 className="text-2xl font-bold font-display text-slate-900 tracking-tight">
              {value}
            </h3>
            {subtext && (
              <p className="text-xs text-slate-400 mt-1 font-medium">
                {subtext}
              </p>
            )}
          </div>
          <div className={cn(
            "h-12 w-12 rounded-xl flex items-center justify-center transition-colors",
            "bg-slate-50 text-slate-400 group-hover:bg-primary/10 group-hover:text-primary"
          )}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
        
        {/* Decorative background element */}
        <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-slate-50 group-hover:bg-primary/5 transition-colors duration-300 -z-0" />
      </Card>
    </motion.div>
  );
}
