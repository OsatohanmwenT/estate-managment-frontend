"use client";

import { Phone, MessageCircle } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import { Badge } from "~/components/ui/badge";
import { cn } from "~/lib/utils";

type OverdueItem = {
  id: string;
  tenantName: string;
  unitInfo: string;
  amount: string; // e.g. "450000" (raw number string for logic)
  dueDate: string; // e.g. "Nov 12"
  daysOverdue: number;
  phoneNumber: string; // Needed for WhatsApp action
};

// Helper to determine severity color
const getSeverityColor = (days: number) => {
  if (days > 30) return "bg-red-100 text-red-700 border-red-200 hover:bg-red-100"; // Critical
  if (days > 7) return "bg-orange-100 text-orange-700 border-orange-200 hover:bg-orange-100"; // Serious
  return "bg-yellow-100 text-yellow-700 border-yellow-200 hover:bg-yellow-100"; // Late
};

// Helper to format currency
const formatNaira = (amount: string) => {
  return `₦${parseFloat(amount).toLocaleString()}`;
};

export const OverdueRentList = ({ items }: { items: OverdueItem[] }) => {
  
  // Handle WhatsApp Click
  const handleWhatsApp = (phone: string) => {
    // Strip leading '0' and add '234', simplistic formatting
    const formatted = "234" + phone.replace(/\D/g, '').slice(-10);
    window.open(`https://wa.me/${formatted}?text=Hello, regarding your rent...`, '_blank');
  };

  return (
    <div className="space-y-3">
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-40 text-neutral-400">
            <p className="text-sm">All payments are up to date! 🎉</p>
        </div>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            className="group flex items-center justify-between p-3 border border-neutral-100 rounded-lg bg-neutral-50 hover:border-neutral-200 hover:shadow-sm transition-all"
          >
            {/* LEFT: Avatar & Info */}
            <div className="flex items-center gap-3 overflow-hidden">
              <Avatar className="h-9 w-9 border border-neutral-200">
                <AvatarFallback className="bg-neutral-50 text-neutral-600 text-xs font-medium">
                  {item.tenantName.split(' ').map(n => n[0]).join('').substring(0,2)}
                </AvatarFallback>
              </Avatar>
              
              <div className="space-y-0.5 min-w-0">
                <p className="text-sm font-semibold text-neutral-800 truncate">
                    {item.tenantName}
                </p>
                <p className="text-xs text-neutral-500 truncate max-w-[140px]">
                    {item.unitInfo}
                </p>
              </div>
            </div>
            
            {/* MIDDLE: Money & Badge (Hidden on very small screens, prioritized) */}
            <div className="text-right flex flex-col items-end gap-1">
              <p className="text-sm font-fira font-bold text-neutral-800">
                {formatNaira(item.amount)}
              </p>
              <Badge 
                variant="outline" 
                className={cn("text-[10px] px-1.5 py-0 h-5 whitespace-nowrap", getSeverityColor(item.daysOverdue))}
              >
                {item.daysOverdue} days late
              </Badge>
            </div>

            {/* RIGHT: Actions */}
            <div className="flex items-center gap-1 pl-2">
               {/* WhatsApp Button (Icon Only) */}
               <Button 
                size="icon" 
                variant="ghost" 
                className="h-8 w-8 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 hover:text-emerald-700"
                onClick={() => handleWhatsApp(item.phoneNumber)}
                title="Message on WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </Button>

              {/* Call Button (Icon Only) */}
              <Button 
                size="icon" 
                variant="ghost" 
                className="h-8 w-8 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                title="Call Tenant"
              >
                <Phone className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};