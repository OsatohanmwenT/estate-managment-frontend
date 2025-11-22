import MaxContainer from "~/components/shared/MaxContainer";
import { dashboardService } from "~/services/dashboardService";
import { DashboardContent } from "~/components/dashboard/DashboardContent";

/**
 * Server Component - Dashboard Page
 *
 * Performance Strategy:
 * - Fetches critical summary stats on the server (SSR)
 * - Passes stats to client component for immediate display
 * - Client component fetches detailed lists after hydration
 *
 * Benefits:
 * - Fast initial page load (only summary stats)
 * - Quick Time to First Contentful Paint (TTFP)
 * - Progressive enhancement (lists load after)
 * - Reduced server rendering time
 */
const DashboardPage = async () => {
  // Only fetch critical summary stats on server for fast initial render
  const stats = await dashboardService.getSummaryStats();

  return (
    <MaxContainer>
      <DashboardContent initialStats={stats} />
    </MaxContainer>
  );
};

export default DashboardPage;
