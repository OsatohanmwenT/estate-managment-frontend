"use client";

import { ColumnDef } from "@tanstack/react-table";
import { PendingPaymentItem } from "~/types/dashboard";
import { format } from "date-fns";
import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "~/components/ui/button";

export const Column: ColumnDef<PendingPaymentItem>[] = [
  {
    accessorKey: "paymentDate",
    header: "Date Claimed",
    cell: ({ row }) => {
      const paymentDate = row.original.paymentDate
        ? new Date(row.original.paymentDate)
        : new Date(row.original.dueDate);
      return (
        <div className="text-sm">{format(paymentDate, "MMM dd, yyyy")}</div>
      );
    },
  },
  {
    accessorKey: "propertyUnit",
    header: "Unit/Property",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">{row.original.propertyUnit}</div>
      );
    },
  },
  {
    accessorKey: "tenantName",
    header: "Customer Name",
    cell: ({ row }) => {
      const initials = row.original.tenantName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

      return (
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xs font-semibold">
            {initials}
          </div>
          <span className="font-medium text-sm">{row.original.tenantName}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => {
      const amount = parseFloat(row.original.amount);
      return (
        <div className="font-semibold text-sm">
          ₦{amount.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
        </div>
      );
    },
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      return (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="h-8 bg-green-600 hover:bg-green-700 text-white"
          >
            <CheckCircle className="mr-1.5 h-3.5 w-3.5" />
            Confirm
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-8 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <XCircle className="mr-1.5 h-3.5 w-3.5" />
            Reject
          </Button>
        </div>
      );
    },
  },
];
