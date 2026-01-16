import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  History, 
  Settings, 
  CreditCard,
  PieChart,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/history", label: "History", icon: History },
    // Placeholders for future features
    { href: "#", label: "Analytics", icon: PieChart, disabled: true },
    { href: "#", label: "Settings", icon: Settings, disabled: true },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-border/50 bg-white min-h-screen sticky top-0">
      <div className="p-6">
        <div className="flex items-center gap-3 px-2">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <CreditCard className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl tracking-tight text-slate-900">
              FinScan
            </h1>
            <p className="text-xs text-muted-foreground font-medium">Smart Report Analysis</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => (
          <Link key={item.label} href={item.disabled ? "#" : item.href}>
            <div
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer group",
                location === item.href
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : item.disabled
                  ? "opacity-50 cursor-not-allowed text-muted-foreground"
                  : "text-slate-600 hover:bg-slate-50 hover:text-primary"
              )}
            >
              <item.icon className={cn(
                "h-5 w-5",
                location === item.href ? "text-white" : "text-slate-400 group-hover:text-primary"
              )} />
              {item.label}
            </div>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-border/50">
        <div className="bg-slate-50 rounded-xl p-4 mb-4 border border-slate-100">
          <h4 className="font-semibold text-sm text-slate-900">Pro Plan</h4>
          <p className="text-xs text-muted-foreground mt-1 mb-3">
            Get unlimited analyses and advanced export options.
          </p>
          <Button size="sm" variant="outline" className="w-full text-xs h-8 bg-white">
            Upgrade
          </Button>
        </div>
        
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive">
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
