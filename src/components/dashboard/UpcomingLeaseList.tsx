"use client";

import { Phone, Mail, Calendar } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import { Badge } from "~/components/ui/badge";
import { cn } from "~/lib/utils";

type LeaseItem = {
  id: string;
  tenantName: string;
  unitInfo: string;
  expiryDate: string; // e.g. "Dec 15, 2025"
  daysUntilExpiry: number;
  phoneNumber: string;
  email: string;
};

// Helper to determine urgency color
const getUrgencyColor = (days: number) => {
  if (days <= 7)
    return "bg-red-100 text-red-700 border-red-200 hover:bg-red-100"; // Critical
  if (days <= 30)
    return "bg-orange-100 text-orange-700 border-orange-200 hover:bg-orange-100"; // Soon
  return "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100"; // Upcoming
};

export const UpcomingLeaseList = ({ items }: { items: LeaseItem[] }) => {
  const handleContact = (email: string) => {
    window.open(`mailto:${email}?subject=Lease Renewal Discussion`, "_blank");
  };

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`, "_self");
  };

  return (
    <div className="space-y-3">
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-40 text-neutral-400">
          <p className="text-sm">No upcoming lease expirations</p>
        </div>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            className="group flex items-center justify-between p-3 border border-neutral-100 rounded-lg bg-white hover:border-neutral-200 hover:shadow-sm transition-all"
          >
            {/* LEFT: Avatar & Info */}
            <div className="flex items-center gap-3 overflow-hidden">
              <Avatar className="h-9 w-9 border border-neutral-200">
                <AvatarFallback className="bg-neutral-50 text-neutral-600 text-xs font-medium">
                  {item.tenantName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .substring(0, 2)}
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

            {/* MIDDLE: Expiry Date & Badge */}
            <div className="text-right flex flex-col items-end gap-1">
              <p className="text-sm font-medium text-neutral-800 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-neutral-500" />
                {item.expiryDate}
              </p>
              <Badge
                variant="outline"
                className={cn(
                  "text-[10px] px-1.5 py-0 h-5 whitespace-nowrap",
                  getUrgencyColor(item.daysUntilExpiry)
                )}
              >
                {item.daysUntilExpiry} days left
              </Badge>
            </div>

            {/* RIGHT: Actions */}
            <div className="flex items-center gap-1 pl-2">
              {/* Renew Button */}
              <Button
                size="sm"
                className="h-8 bg-primary hover:bg-primary/90 text-white text-xs px-3"
                title="Initiate Renewal"
              >
                Renew
              </Button>

              {/* Contact Button */}
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                onClick={() => handleContact(item.email)}
                title="Send Email"
              >
                <Mail className="h-4 w-4" />
              </Button>

              {/* Call Button */}
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                onClick={() => handleCall(item.phoneNumber)}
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
