import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { cn } from "~/lib/utils"; // Assuming you have a cn utility

interface StatsCardProps {
  title: string;
  Icon: React.ElementType;
  value: string | number;
  description?: string;
  variant?: "default" | "destructive" | "warning" | "success";
  actionLabel?: string; // e.g. "View Details"
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  Icon, 
  value, 
  description,
  variant = "default",
  actionLabel
}) => {
  
  // Color maps
  const variantStyles = {
    default: "text-neutral-600",
    destructive: "text-red-600",
    warning: "text-amber-600",
    success: "text-emerald-600"
  };

  const borderStyles = {
    default: "border-neutral-200",
    destructive: "border-l-4 border-l-red-500", // Left border accent
    warning: "border-l-4 border-l-amber-500",
    success: "border-l-4 border-l-emerald-500"
  };

  return (
    <Card className={cn("rounded-sm gap-2 shadow-sm", borderStyles[variant])}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-normal text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={cn("h-4 w-4", variantStyles[variant])} />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold font-fira">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">
            {description}
          </p>
        )}
        {actionLabel && (
             <div className="mt-3 text-xs font-medium cursor-pointer hover:underline flex items-center gap-1">
                {actionLabel} <span>&rarr;</span>
             </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StatsCard;