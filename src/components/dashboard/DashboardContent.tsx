"use client";

import { Currency, FileIcon, HomeIcon, PersonStanding } from "lucide-react";
import { Column } from "~/components/dashboard/Column";
import StatsCard from "~/components/dashboard/StatsCard";
import { DataTable } from "~/components/shared/DataTable";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { OverdueRentList } from "~/components/dashboard/OverdueRentlist";
import { UpcomingLeaseList } from "~/components/dashboard/UpcomingLeaseList";
import {
  DashboardListSkeleton,
  DashboardTableSkeleton,
} from "./DashboardSkeletons";
import {
  useOverdueRentItems,
  usePendingPayments,
  useUpcomingLeaseItems,
} from "~/hooks/useDashboard";
import type { DashboardSummary } from "~/types/dashboard";

interface DashboardContentProps {
  initialStats: DashboardSummary;
}

export function DashboardContent({ initialStats }: DashboardContentProps) {
  // Fetch dynamic data using React Query hooks
  const { data: overdueRentItems = [], isLoading: isLoadingOverdue } =
    useOverdueRentItems();
  const { data: pendingPayments = [], isLoading: isLoadingPending } =
    usePendingPayments();
  const { data: upcomingLeases = [], isLoading: isLoadingLeases } =
    useUpcomingLeaseItems(60);

  const isLoading = isLoadingOverdue || isLoadingPending || isLoadingLeases;

  // Format dates for display
  const formatDate = (isoDate: string) => {
    return new Date(isoDate).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formattedOverdueRent = overdueRentItems.map((item) => ({
    ...item,
    dueDate: formatDate(item.dueDate),
  }));

  const formattedUpcomingLeases = upcomingLeases.map((item) => ({
    ...item,
    expiryDate: formatDate(item.expiryDate),
  }));

  return (
    <>
      {/* Stats Cards - Server-rendered with initial data */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Overdue Rent"
          Icon={HomeIcon}
          value={`₦${parseFloat(initialStats.overdueRent.totalAmount).toLocaleString()}`}
        />
        <StatsCard
          title="Occupancy Rate"
          Icon={PersonStanding}
          value={`${initialStats.occupancy.rate}%`}
        />
        <StatsCard
          title="Pending Payments"
          Icon={Currency}
          value={`₦${parseFloat(initialStats.pendingPayments.totalAmount).toLocaleString()}`}
        />
        <StatsCard
          title="Upcoming Lease Expirations"
          Icon={FileIcon}
          value={initialStats.upcomingLeaseExpirations.count.toString()}
        />
      </div>

      {/* Dynamic Lists - Client-side rendered */}
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
        <Card className="bg-white mt-5 h-96 rounded-sm gap-1 border-neutral-200 shadow-none w-full">
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="text-xl font-sans font-medium text-primary">
              Overdue Rent
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-2 overflow-y-auto no-scrollbar">
            {isLoading ? (
              <DashboardListSkeleton />
            ) : (
              <OverdueRentList items={formattedOverdueRent} />
            )}
          </CardContent>
        </Card>

        <Card className="bg-white mt-5 h-96 rounded-sm gap-1 border-neutral-200 shadow-none w-full">
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="text-xl font-sans font-medium text-primary">
              Upcoming Lease Expirations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 overflow-y-auto no-scrollbar">
            {isLoading ? (
              <DashboardListSkeleton />
            ) : (
              <UpcomingLeaseList items={formattedUpcomingLeases} />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Pending Payments Table - Client-side rendered */}
      <div className="flex">
        <Card className="bg-white mt-5 rounded-sm gap-1 border-neutral-200 shadow-none w-full">
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="text-xl font-medium text-neutral-800">
              Pending Rent Payment
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            {isLoading ? (
              <DashboardTableSkeleton />
            ) : (
              <DataTable columns={Column} data={pendingPayments} />
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
