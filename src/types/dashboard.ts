export interface DashboardSummary {
  /** Portfolio Occupancy and Health */
  occupancy: {
    occupiedUnits: number; // Number of currently occupied units
    vacantUnits: number; // Number of currently vacant units
    totalUnits: number; // Total units in the portfolio
    rate: number; // Percentage occupancy (e.g., 88.24)
  };

  /** Overdue Rent Stats */
  overdueRent: {
    tenantCount: number; // Number of distinct tenants with overdue rent
    invoiceCount: number; // Total number of overdue invoices
    totalAmount: string; // Total overdue amount (formatted string, e.g., "5500000.00")
  };

  /** Pending Payment Confirmation Stats */
  pendingPayments: {
    count: number; // Number of payments awaiting reconciliation
    totalAmount: string; // Total amount currently pending confirmation
  };

  /** Lease Expiration Stats (within next 30/60 days) */
  upcomingLeaseExpirations: {
    count: number; // Total number of leases expiring soon
    // NOTE: Full list data is intentionally omitted here to keep the summary fast.
  };
}

// ============================================================================
// OVERDUE RENT (Highly Actionable Card List)
// ============================================================================

/** Data structure for the highly actionable "Overdue Rent" card list. */
export interface OverdueRentItem {
  id: string; // Unique ID for the overdue item (invoice or rent record)
  tenantName: string; // Tenant's full name
  unitInfo: string; // Combined property/unit display string (e.g., "Flat 4, Lekki Phase 1")
  amount: string; // Overdue amount (e.g., "2500000.00")
  dueDate: string; // The original due date (ISO string recommended: "2025-10-01T00:00:00Z")
  daysOverdue: number; // The critical metric (calculated from dueDate)
  phoneNumber: string; // Required for the WhatsApp quick-action button
}

// ============================================================================
// UPCOMING LEASE EXPIRATIONS (Planning List)
// ============================================================================

/** Data structure for the "Upcoming Lease Expirations" planning list. */
export interface UpcomingLeaseItem {
  id: string; // Unique ID for the lease agreement
  tenantName: string; // Tenant's full name
  unitInfo: string; // Property + Unit combined display
  expiryDate: string; // Lease end date (ISO string)
  daysUntilExpiry: number; // Days remaining until expiration (calculated)

  // Contact info for renewal outreach
  phoneNumber: string;
  email: string;
}

// ============================================================================
// PENDING RENT PAYMENT (Reconciliation Table)
// ============================================================================

/** Data structure for the "Pending Rent Payment" reconciliation table. */
export interface PendingPaymentItem {
  id: string; // Unique ID for the pending payment/invoice
  amount: string; // The payment amount (e.g., "450000.00")

  // Dates
  dueDate: string; // Original invoice due date (for context)
  paymentDate: string; // Date/Time tenant *claims* they paid (ISO string)

  // Tenant Info (for communication)
  tenantId: string;
  tenantName: string;
  tenantPhone: string;

  // Property Info (for matching against bank statement/unit history)
  propertyUnit: string; // Combined display string (e.g., "Adebayo Estate, Unit 2")
  note: string | null; // Tenant's note/reference (Crucial for reconciliation)

  // Actions will use the 'id' to confirm or reject the payment
}

// ============================================================================
// LEGACY TYPES (Kept for backward compatibility - can be deprecated)
// ============================================================================

/** @deprecated Use DashboardSummary instead */
export interface OccupancyStats {
  occupiedUnits: number;
  vacantUnits: number;
  totalUnits: number;
  rate: number;
}

/** @deprecated Use DashboardSummary instead */
export interface OverdueRentStats {
  tenantCount: number;
  invoiceCount: number;
  totalAmount: string;
}

/** @deprecated Use DashboardSummary instead */
export interface PendingPaymentsStats {
  count: number;
  totalAmount: string;
}

/** @deprecated Use UpcomingLeaseItem instead */
export interface LeaseExpiration {
  id: string;
  tenantName: string;
  unitNumber: string;
  expirationDate: string;
  [key: string]: any;
}

/** @deprecated Use DashboardSummary instead */
export interface UpcomingLeaseExpirationsStats {
  count: number;
  leases: LeaseExpiration[];
}

/** @deprecated Use DashboardSummary instead */
export interface DashboardStats {
  occupancy: OccupancyStats;
  overdueRent: OverdueRentStats;
  pendingPayments: PendingPaymentsStats;
  upcomingLeaseExpirations: UpcomingLeaseExpirationsStats;
}

/** @deprecated Use OverdueRentItem instead */
export interface OverdueRentTenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOverdue: string;
  overdueCount: number;
  oldestDueDate: string;
}

/** @deprecated Use PendingPaymentItem instead */
export interface PendingPayment {
  id: string;
  amount: string;
  dueDate: string;
  status: "pending";
  isOverdue: boolean;
  paymentDate: string | null;
  note: string | null;
  tenantId: string;
  tenantName: string;
  tenantPhone: string;
  tenantEmail: string;
  propertyId: string;
  propertyUnit: string;
  propertyType: string;
  propertyAddress: string;
  unitId: string;
  unitType: string;
}
